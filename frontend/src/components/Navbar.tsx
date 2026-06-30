import React from 'react';
import { ShoppingBag, ShoppingCart, Settings, ClipboardList, Search } from 'lucide-react';

interface NavbarProps {
  cartCount: number;
  onCartOpen: () => void;
  currentView: string;
  onViewChange: (view: string) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  cartCount,
  onCartOpen,
  currentView,
  onViewChange,
  searchQuery,
  onSearchChange,
}) => {
  return (
    <nav className="navbar">
      <div className="nav-brand" onClick={() => onViewChange('home')}>
        <ShoppingBag size={28} />
        <span>Veloce Store</span>
      </div>

      {currentView === 'store' && (
        <div className="nav-search">
          <Search size={18} className="text-secondary" />
          <input
            type="text"
            placeholder="Search products..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
          />
        </div>
      )}

      <div className="nav-actions">
        <button
          className={`nav-btn ${currentView === 'home' ? 'active' : ''}`}
          onClick={() => onViewChange('home')}
        >
          Home
        </button>
        <button
          className={`nav-btn ${currentView === 'store' ? 'active' : ''}`}
          onClick={() => onViewChange('store')}
        >
          Store
        </button>
        <button
          className={`nav-btn ${currentView === 'orders' ? 'active' : ''}`}
          onClick={() => onViewChange('orders')}
          title="View Orders"
        >
          <ClipboardList size={18} />
          <span>Orders</span>
        </button>
        <button
          className={`nav-btn ${currentView === 'admin' ? 'active' : ''}`}
          onClick={() => onViewChange('admin')}
          title="Admin Panel"
        >
          <Settings size={18} />
          <span>Admin</span>
        </button>
        <button className="nav-btn cart-btn" onClick={onCartOpen}>
          <ShoppingCart size={18} />
          <span>Cart</span>
          {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
        </button>
      </div>
    </nav>
  );
};
