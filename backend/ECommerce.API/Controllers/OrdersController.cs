using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using ECommerce.API.Data;
using ECommerce.API.Models;

namespace ECommerce.API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class OrdersController : ControllerBase
    {
        private readonly AppDbContext _context;

        public OrdersController(AppDbContext context)
        {
            _context = context;
        }

        // GET: api/Orders
        [HttpGet]
        public async Task<ActionResult<IEnumerable<Order>>> GetOrders()
        {
            return await _context.Orders
                .Include(o => o.OrderItems)
                .ThenInclude(oi => oi.Product)
                .OrderByDescending(o => o.OrderDate)
                .ToListAsync();
        }

        // POST: api/Orders
        [HttpPost]
        public async Task<ActionResult<Order>> PostOrder(OrderDto orderDto)
        {
            if (orderDto == null || orderDto.Items == null || !orderDto.Items.Any())
            {
                return BadRequest("Order items cannot be empty.");
            }

            using var transaction = await _context.Database.BeginTransactionAsync();

            try
            {
                var order = new Order
                {
                    CustomerName = orderDto.CustomerName,
                    CustomerEmail = orderDto.CustomerEmail,
                    OrderDate = DateTime.UtcNow,
                    Status = "Processing",
                    TotalAmount = 0
                };

                decimal total = 0;

                foreach (var itemDto in orderDto.Items)
                {
                    var product = await _context.Products.FindAsync(itemDto.ProductId);
                    if (product == null)
                    {
                        return BadRequest($"Product with ID {itemDto.ProductId} not found.");
                    }

                    if (product.Stock < itemDto.Quantity)
                    {
                        return BadRequest($"Insufficient stock for {product.Name}. Available: {product.Stock}, Requested: {itemDto.Quantity}");
                    }

                    // Deduct stock
                    product.Stock -= itemDto.Quantity;
                    _context.Entry(product).State = EntityState.Modified;

                    var orderItem = new OrderItem
                    {
                        ProductId = product.Id,
                        Quantity = itemDto.Quantity,
                        Price = product.Price
                    };

                    order.OrderItems.Add(orderItem);
                    total += product.Price * itemDto.Quantity;
                }

                order.TotalAmount = total;
                _context.Orders.Add(order);
                await _context.SaveChangesAsync();

                await transaction.CommitAsync();

                // Load product details in response order items
                await _context.Entry(order).Collection(o => o.OrderItems).LoadAsync();
                foreach (var item in order.OrderItems)
                {
                    await _context.Entry(item).Reference(oi => oi.Product).LoadAsync();
                }

                return CreatedAtAction(nameof(GetOrders), new { id = order.Id }, order);
            }
            catch (Exception)
            {
                await transaction.RollbackAsync();
                return StatusCode(500, "An error occurred while placing the order.");
            }
        }

        public class OrderDto
        {
            public string CustomerName { get; set; } = string.Empty;
            public string CustomerEmail { get; set; } = string.Empty;
            public List<OrderItemDto> Items { get; set; } = new();
        }

        public class OrderItemDto
        {
            public int ProductId { get; set; }
            public int Quantity { get; set; }
        }
    }
}
