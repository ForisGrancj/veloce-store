import React from 'react';
import { ArrowRight, ShieldCheck, Truck, RotateCcw, Zap } from 'lucide-react';
import type { Product } from '../types';
import { ProductCard } from './ProductCard';

interface HomeHeroProps {
  onShopNow: () => void;
  onCategorySelect: (category: string) => void;
  featuredProducts: Product[];
  onAddToCart: (product: Product) => void;
}

export const HomeHero: React.FC<HomeHeroProps> = ({
  onShopNow,
  onCategorySelect,
  featuredProducts,
  onAddToCart,
}) => {
  const categories = [
    { name: 'Electronics', count: '3 Products', bg: 'rgba(69, 243, 255, 0.05)', icon: '💻' },
    { name: 'Home & Living', count: '4 Products', bg: 'rgba(146, 84, 222, 0.05)', icon: '🏡' },
    { name: 'Accessories', count: '2 Products', bg: 'rgba(102, 252, 241, 0.05)', icon: '🎒' },
    { name: 'Clothing', count: '3 Products', bg: 'rgba(179, 127, 235, 0.05)', icon: '👟' },
  ];

  return (
    <div className="home-container">
      {/* Hero Section */}
      <section className="hero-section glass">
        <div className="hero-content">
          <div className="hero-badge">
            <Zap size={14} className="text-cyan" />
            <span>Discover the Future of Shopping</span>
          </div>
          <h1 className="hero-title">
            Upgrade Your Lifestyle <br />
            With <span className="text-gradient">Premium Gear</span>
          </h1>
          <p className="hero-subtitle">
            Explore our curated catalog of ultra-high quality gadgets, designer accessories, and home goods. Elevate your everyday style with Veloce.
          </p>
          <button className="btn-primary hero-cta" onClick={onShopNow}>
            Explore Catalog
            <ArrowRight size={18} />
          </button>
        </div>
        <div className="hero-image-pane">
          <img
            src="https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=600&auto=format&fit=crop"
            alt="Featured Hero Product"
            className="hero-promo-img"
          />
        </div>
      </section>

      {/* Trust Badges */}
      <section className="highlights-section">
        <div className="highlight-card glass">
          <Truck size={32} className="text-cyan" />
          <div>
            <h3>Free Fast Delivery</h3>
            <p>On all orders above 1000 TRY. Dispatched within 24 hours.</p>
          </div>
        </div>
        <div className="highlight-card glass">
          <ShieldCheck size={32} className="text-cyan" />
          <div>
            <h3>Secure Transactions</h3>
            <p>Your payment data is fully encrypted and processed securely.</p>
          </div>
        </div>
        <div className="highlight-card glass">
          <RotateCcw size={32} className="text-cyan" />
          <div>
            <h3>30-Day Returns</h3>
            <p>Not fully satisfied? Send it back within 30 days for a full refund.</p>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="home-categories">
        <h2 className="section-title">Shop by Category</h2>
        <div className="category-grid">
          {categories.map((cat) => (
            <div
              key={cat.name}
              className="home-category-card glass"
              onClick={() => onCategorySelect(cat.name)}
              style={{ background: cat.bg }}
            >
              <span className="category-icon">{cat.icon}</span>
              <h3>{cat.name}</h3>
              <p>{cat.count}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      {featuredProducts.length > 0 && (
        <section className="featured-section">
          <div className="section-header">
            <h2 className="section-title">Featured Products</h2>
            <button className="btn-secondary" onClick={onShopNow}>
              View All
            </button>
          </div>
          <div className="product-grid" style={{ marginTop: 24 }}>
            {featuredProducts.slice(0, 3).map((prod) => (
              <ProductCard
                key={prod.id}
                product={prod}
                onAddToCart={onAddToCart}
              />
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
