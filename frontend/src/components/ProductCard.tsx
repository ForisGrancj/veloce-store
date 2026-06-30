import React, { useState } from 'react';
import { Plus, EyeOff } from 'lucide-react';
import type { Product } from '../types';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onAddToCart }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const isOutOfStock = product.stock <= 0;

  return (
    <div className="product-card glass" style={{ height: isExpanded ? 'auto' : '430px' }}>
      <div className="product-image-container">
        <img
          src={product.imageUrl}
          alt={product.name}
          className="product-image"
          onError={(e) => {
            // fallback image if broken link
            (e.target as HTMLImageElement).src =
              'https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=600&auto=format&fit=crop';
          }}
        />
        <span className="product-tag">{product.category}</span>
      </div>

      <div className="product-info">
        <h3 className="product-title">{product.name}</h3>
        <p
          className={`product-desc ${isExpanded ? 'expanded' : ''}`}
          onClick={() => setIsExpanded(!isExpanded)}
          title="Click to expand description"
        >
          {product.description}
        </p>
        
        <div className="product-meta">
          <span className="product-price">
            {product.price.toLocaleString('tr-TR', { style: 'currency', currency: 'TRY' })}
          </span>
          <button
            className="btn-add-cart"
            onClick={() => onAddToCart(product)}
            disabled={isOutOfStock}
            style={{
              background: isOutOfStock
                ? 'rgba(255,255,255,0.05)'
                : 'linear-gradient(135deg, var(--accent-cyan), var(--accent-blue))',
              color: isOutOfStock ? 'var(--text-secondary)' : '#0b0c10',
              cursor: isOutOfStock ? 'not-allowed' : 'pointer',
              boxShadow: isOutOfStock ? 'none' : undefined,
            }}
            title={isOutOfStock ? 'Out of Stock' : 'Add to Cart'}
          >
            {isOutOfStock ? <EyeOff size={18} /> : <Plus size={18} />}
          </button>
        </div>
      </div>
    </div>
  );
};
