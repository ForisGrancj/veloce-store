import { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { ProductCard } from './components/ProductCard';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutForm } from './components/CheckoutForm';
import { AdminPanel } from './components/AdminPanel';
import { OrdersList } from './components/OrdersList';
import { HomeHero } from './components/HomeHero';
import { api } from './services/api';
import type { Product, CartItem, Order } from './types';

function App() {
  const [products, setProducts] = useState<Product[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [cart, setCart] = useState<CartItem[]>(() => {
    const stored = localStorage.getItem('veloce_cart');
    return stored ? JSON.parse(stored) : [];
  });
  
  const [currentView, setCurrentView] = useState<string>('home'); // 'home' | 'store' | 'checkout' | 'admin' | 'orders'
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [loading, setLoading] = useState(true);

  // Toast notifications state
  const [toastMessage, setToastMessage] = useState('');
  const [toastType, setToastType] = useState<'success' | 'error'>('success');
  const [showToast, setShowToast] = useState(false);

  // Save cart to local storage
  useEffect(() => {
    localStorage.setItem('veloce_cart', JSON.stringify(cart));
  }, [cart]);

  // Fetch initial products
  const fetchProducts = async () => {
    try {
      setLoading(true);
      const data = await api.getProducts();
      setProducts(data);
    } catch (err) {
      showNotification('Failed to load products from server.', 'error');
    } finally {
      setLoading(false);
    }
  };

  // Fetch initial orders
  const fetchOrders = async () => {
    try {
      const data = await api.getOrders();
      setOrders(data);
    } catch (err) {
      showNotification('Failed to load orders from server.', 'error');
    }
  };

  useEffect(() => {
    fetchProducts();
    fetchOrders();
  }, []);

  const showNotification = (message: string, type: 'success' | 'error' = 'success') => {
    setToastMessage(message);
    setToastType(type);
    setShowToast(true);
    setTimeout(() => {
      setShowToast(false);
    }, 3000);
  };

  // Cart operations
  const handleAddToCart = (product: Product) => {
    const existing = cart.find((item) => item.product.id === product.id);
    if (existing) {
      if (existing.quantity >= product.stock) {
        showNotification(`Cannot add more. Only ${product.stock} items are in stock.`, 'error');
        return;
      }
      setCart(
        cart.map((item) =>
          item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        )
      );
    } else {
      setCart([...cart, { product, quantity: 1 }]);
    }
    showNotification(`${product.name} added to cart!`);
  };

  const handleUpdateQuantity = (productId: number, quantity: number) => {
    if (quantity <= 0) {
      handleRemoveFromCart(productId);
      return;
    }
    const cartItem = cart.find((item) => item.product.id === productId);
    if (cartItem && quantity > cartItem.product.stock) {
      showNotification(`Insufficient stock. Only ${cartItem.product.stock} available.`, 'error');
      return;
    }
    setCart(
      cart.map((item) =>
        item.product.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const handleRemoveFromCart = (productId: number) => {
    setCart(cart.filter((item) => item.product.id !== productId));
    showNotification('Item removed from cart.');
  };

  // Checkout operations
  const handlePlaceOrder = async (name: string, email: string) => {
    try {
      const orderData = {
        customerName: name,
        customerEmail: email,
        items: cart.map((item) => ({
          productId: item.product.id,
          quantity: item.quantity,
        })),
      };

      await api.createOrder(orderData);
      setCart([]);
      showNotification('Order placed successfully! Thank you for shopping.', 'success');
      setCurrentView('store');
      fetchProducts(); // reload products to reflect new stock levels
      fetchOrders(); // reload order list
    } catch (err: any) {
      showNotification(err.message || 'Error occurred while placing the order.', 'error');
    }
  };

  // Admin operations
  const handleAddProduct = async (productData: Omit<Product, 'id'>) => {
    try {
      await api.createProduct(productData);
      showNotification('Product created successfully!');
      fetchProducts();
    } catch (err) {
      showNotification('Failed to create product.', 'error');
    }
  };

  const handleUpdateProduct = async (productData: Product) => {
    try {
      await api.updateProduct(productData.id, productData);
      showNotification('Product updated successfully!');
      fetchProducts();
    } catch (err) {
      showNotification('Failed to update product.', 'error');
    }
  };

  const handleDeletedProduct = async (productId: number) => {
    try {
      await api.deleteProduct(productId);
      showNotification('Product deleted successfully!');
      fetchProducts();
    } catch (err) {
      showNotification('Failed to delete product.', 'error');
    }
  };

  // Filtering
  const filteredProducts = products.filter((product) => {
    const matchesSearch =
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory =
      selectedCategory === 'All' ||
      product.category.toLowerCase() === selectedCategory.toLowerCase();
    return matchesSearch && matchesCategory;
  });

  const categories = ['All', 'Electronics', 'Home & Living', 'Accessories', 'Clothing'];
  const totalCartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="app-container">
      <Navbar
        cartCount={totalCartCount}
        onCartOpen={() => setIsCartOpen(true)}
        currentView={currentView}
        onViewChange={(view) => setCurrentView(view)}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />

      <main className="main-content">
        {currentView === 'home' && (
          <HomeHero
            onShopNow={() => {
              setSelectedCategory('All');
              setCurrentView('store');
            }}
            onCategorySelect={(cat) => {
              setSelectedCategory(cat);
              setCurrentView('store');
            }}
            featuredProducts={products}
            onAddToCart={handleAddToCart}
          />
        )}

        {currentView === 'store' && (
          <>
            {/* Category Filter Chips */}
            <div className="category-bar">
              {categories.map((cat) => (
                <button
                  key={cat}
                  className={`category-chip ${selectedCategory === cat ? 'active' : ''}`}
                  onClick={() => setSelectedCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>

            {loading ? (
              <div style={{ textAlign: 'center', padding: 64, color: 'var(--text-secondary)' }}>
                <div style={{ fontSize: 16 }}>Connecting to API server and loading catalog...</div>
              </div>
            ) : filteredProducts.length === 0 ? (
              <div style={{ textAlign: 'center', padding: 64, color: 'var(--text-secondary)' }}>
                <h3>No products match your search.</h3>
                <p>Try clearing your filters or search term.</p>
              </div>
            ) : (
              <div className="product-grid">
                {filteredProducts.map((prod) => (
                  <ProductCard
                    key={prod.id}
                    product={prod}
                    onAddToCart={handleAddToCart}
                  />
                ))}
              </div>
            )}
          </>
        )}

        {currentView === 'checkout' && (
          <CheckoutForm
            cartItems={cart}
            onSubmit={handlePlaceOrder}
            onCancel={() => setCurrentView('store')}
          />
        )}

        {currentView === 'admin' && (
          <AdminPanel
            products={products}
            onAddProduct={handleAddProduct}
            onUpdateProduct={handleUpdateProduct}
            onDeleteProduct={handleDeletedProduct}
            onRefresh={fetchProducts}
          />
        )}

        {currentView === 'orders' && (
          <OrdersList
            orders={orders}
            onRefresh={fetchOrders}
          />
        )}
      </main>

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cart}
        onUpdateQuantity={handleUpdateQuantity}
        onRemove={handleRemoveFromCart}
        onCheckout={() => {
          setIsCartOpen(false);
          setCurrentView('checkout');
        }}
      />

      {/* Toast Notification */}
      <div className={`toast ${showToast ? 'show' : ''} ${toastType}`}>
        <span>{toastMessage}</span>
      </div>
    </div>
  );
}

export default App;
