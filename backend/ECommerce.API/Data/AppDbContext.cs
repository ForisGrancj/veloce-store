using Microsoft.EntityFrameworkCore;
using ECommerce.API.Models;

namespace ECommerce.API.Data
{
    public class AppDbContext : DbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> options) : base(options)
        {
        }

        public DbSet<Product> Products => Set<Product>();
        public DbSet<Order> Orders => Set<Order>();
        public DbSet<OrderItem> OrderItems => Set<OrderItem>();

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);

            // Configure entity relationships and constraints if needed
            modelBuilder.Entity<OrderItem>()
                .HasOne(oi => oi.Order)
                .WithMany(o => o.OrderItems)
                .HasForeignKey(oi => oi.OrderId);

            modelBuilder.Entity<OrderItem>()
                .HasOne(oi => oi.Product)
                .WithMany()
                .HasForeignKey(oi => oi.ProductId);

            modelBuilder.Entity<Product>().Property(p => p.Price).HasPrecision(18, 2);
            modelBuilder.Entity<Order>().Property(o => o.TotalAmount).HasPrecision(18, 2);
            modelBuilder.Entity<OrderItem>().Property(oi => oi.Price).HasPrecision(18, 2);

            // Seed mock data
            modelBuilder.Entity<Product>().HasData(
                new Product
                {
                    Id = 1,
                    Name = "Veloce Wireless Headphones",
                    Description = "Premium active noise-cancelling wireless headphones with 40-hour battery life, high-fidelity sound, and ultra-comfortable memory foam earcups.",
                    Price = 1899.99m,
                    Category = "Electronics",
                    ImageUrl = "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&auto=format&fit=crop",
                    Stock = 25
                },
                new Product
                {
                    Id = 2,
                    Name = "Chronos Smart Watch Edition",
                    Description = "Elegant smartwatch featuring an Always-On AMOLED display, comprehensive fitness tracking, blood oxygen monitoring, and 5 ATM water resistance.",
                    Price = 2499.00m,
                    Category = "Electronics",
                    ImageUrl = "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&auto=format&fit=crop",
                    Stock = 15
                },
                new Product
                {
                    Id = 3,
                    Name = "Apex Mechanical Keyboard",
                    Description = "Tactile mechanical keyboard featuring customizable RGB backlighting, hot-swappable linear switches, and a premium aluminum frame.",
                    Price = 1299.50m,
                    Category = "Electronics",
                    ImageUrl = "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=600&auto=format&fit=crop",
                    Stock = 30
                },
                new Product
                {
                    Id = 4,
                    Name = "Nordic Leather Backpack",
                    Description = "Handcrafted water-resistant full-grain leather backpack. Features a padded laptop compartment (up to 16 inches) and magnetic quick-access buckles.",
                    Price = 3199.00m,
                    Category = "Accessories",
                    ImageUrl = "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&auto=format&fit=crop",
                    Stock = 8
                },
                new Product
                {
                    Id = 5,
                    Name = "Aura Minimalist Desk Lamp",
                    Description = "Sleek, touch-controlled LED desk lamp with adjustable color temperature, brightness levels, and a built-in wireless charging pad for your phone.",
                    Price = 749.99m,
                    Category = "Home & Living",
                    ImageUrl = "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=600&auto=format&fit=crop",
                    Stock = 40
                },
                new Product
                {
                    Id = 6,
                    Name = "Barista Drip Coffee Maker",
                    Description = "Precision temperature control coffee maker with a thermal carafe, programmable timer, and custom flow-rate extraction settings.",
                    Price = 1599.00m,
                    Category = "Home & Living",
                    ImageUrl = "https://images.unsplash.com/photo-1517256064527-09c53b2d0bc6?w=600&auto=format&fit=crop",
                    Stock = 12
                },
                new Product
                {
                    Id = 7,
                    Name = "Artisan Ceramic Mug",
                    Description = "Charming, hand-thrown ceramic mug with a unique speckled glaze finish. Microwave and dishwasher safe, perfect for your morning brew.",
                    Price = 249.99m,
                    Category = "Home & Living",
                    ImageUrl = "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=600&auto=format&fit=crop",
                    Stock = 50
                },
                new Product
                {
                    Id = 8,
                    Name = "Aero running Shoes",
                    Description = "Ultra-lightweight breathable athletic running shoes featuring advanced shock absorption soles and ergonomic arch support.",
                    Price = 1899.00m,
                    Category = "Clothing",
                    ImageUrl = "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&auto=format&fit=crop",
                    Stock = 20
                },
                new Product
                {
                    Id = 9,
                    Name = "ErgoFit Office Chair",
                    Description = "Ergonomic high-back office chair with lumbar support, adjustable 3D armrests, breathable mesh, and smooth-rolling caster wheels.",
                    Price = 4599.00m,
                    Category = "Home & Living",
                    ImageUrl = "https://images.unsplash.com/photo-1505797149-43b0069ec26b?w=600&auto=format&fit=crop",
                    Stock = 10
                },
                new Product
                {
                    Id = 10,
                    Name = "HydroCharge Water Bottle",
                    Description = "Double-walled vacuum insulated stainless steel water bottle. Keeps drinks cold for 24 hours or hot for 12 hours. Leak-proof sports lid.",
                    Price = 349.99m,
                    Category = "Accessories",
                    ImageUrl = "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=600&auto=format&fit=crop",
                    Stock = 60
                },
                new Product
                {
                    Id = 11,
                    Name = "VoltPac 20K Power Bank",
                    Description = "Ultra-high capacity portable charger with 20,000mAh battery, dual USB-C Power Delivery ports, and digital status screen.",
                    Price = 899.00m,
                    Category = "Electronics",
                    ImageUrl = "https://images.unsplash.com/photo-1609592424089-9a74828f7311?w=600&auto=format&fit=crop",
                    Stock = 35
                },
                new Product
                {
                    Id = 12,
                    Name = "Urban Explorer Sunglasses",
                    Description = "Classic polarized sunglasses with lightweight acetate frame, UV400 protective lenses, and scratch-resistant coating.",
                    Price = 599.00m,
                    Category = "Clothing",
                    ImageUrl = "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600&auto=format&fit=crop",
                    Stock = 22
                }
            );
        }
    }
}
