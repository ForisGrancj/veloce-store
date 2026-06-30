import React, { useState } from 'react';
import { CreditCard, ArrowLeft, Loader2 } from 'lucide-react';
import type { CartItem } from '../types';

interface CheckoutFormProps {
  cartItems: CartItem[];
  onSubmit: (customerName: string, customerEmail: string) => Promise<void>;
  onCancel: () => void;
}

export const CheckoutForm: React.FC<CheckoutFormProps> = ({
  cartItems,
  onSubmit,
  onCancel,
}) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);

  const totalAmount = cartItems.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email) return;

    setLoading(true);
    try {
      await onSubmit(name, email);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="checkout-view glass">
      <button className="btn-btn nav-btn" onClick={onCancel} style={{ marginBottom: 20, padding: 0 }}>
        <ArrowLeft size={16} />
        Back to Store
      </button>

      <h2 className="checkout-title">Complete Your Order</h2>

      <div style={{ marginBottom: 24, background: 'rgba(255,255,255,0.02)', padding: 16, borderRadius: 8 }}>
        <h4 style={{ margin: '0 0 12px 0', fontSize: 15 }}>Order Summary</h4>
        {cartItems.map((item) => (
          <div
            key={item.product.id}
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              fontSize: 13,
              color: 'var(--text-secondary)',
              marginBottom: 8,
            }}
          >
            <span>
              {item.product.name} (x{item.quantity})
            </span>
            <span>
              {(item.product.price * item.quantity).toLocaleString('tr-TR', {
                style: 'currency',
                currency: 'TRY',
              })}
            </span>
          </div>
        ))}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            fontWeight: 700,
            fontSize: 15,
            borderTop: '1px solid rgba(255,255,255,0.05)',
            paddingTop: 12,
            marginTop: 12,
          }}
        >
          <span>Total:</span>
          <span className="text-cyan">
            {totalAmount.toLocaleString('tr-TR', { style: 'currency', currency: 'TRY' })}
          </span>
        </div>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="customer-name">Full Name</label>
          <input
            id="customer-name"
            type="text"
            className="form-input"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="John Doe"
            disabled={loading}
          />
        </div>

        <div className="form-group">
          <label htmlFor="customer-email">Email Address</label>
          <input
            id="customer-email"
            type="email"
            className="form-input"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="john@example.com"
            disabled={loading}
          />
        </div>

        <div style={{ borderTop: '1px solid rgba(255,255,255,0.05)', padding: '20px 0 0 0', marginTop: 24 }}>
          <h4 style={{ margin: '0 0 16px 0', fontSize: 15, display: 'flex', alignItems: 'center', gap: 8 }}>
            <CreditCard size={18} className="text-cyan" />
            Payment Information (Simulation)
          </h4>
          
          <div className="form-group">
            <label>Card Number</label>
            <input type="text" className="form-input" placeholder="4242 •••• •••• 4242" disabled />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Expiry Date</label>
              <input type="text" className="form-input" placeholder="MM/YY" disabled />
            </div>
            <div className="form-group">
              <label>CVC / CVV</label>
              <input type="text" className="form-input" placeholder="•••" disabled />
            </div>
          </div>
        </div>

        <button
          type="submit"
          className="btn-checkout"
          style={{ marginTop: 12 }}
          disabled={loading || !name || !email}
        >
          {loading ? (
            <>
              <Loader2 size={18} className="spin" />
              Processing...
            </>
          ) : (
            'Pay & Place Order'
          )}
        </button>
      </form>
    </div>
  );
};
