import React from 'react';
import { RefreshCw, ShoppingCart, Calendar, User, Mail, DollarSign } from 'lucide-react';
import type { Order } from '../types';

interface OrdersListProps {
  orders: Order[];
  onRefresh: () => void;
}

export const OrdersList: React.FC<OrdersListProps> = ({ orders, onRefresh }) => {
  return (
    <div className="admin-container">
      <div className="admin-header">
        <h1>Orders Directory</h1>
        <button className="btn-secondary" onClick={onRefresh} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <RefreshCw size={16} />
          Refresh
        </button>
      </div>

      <div className="orders-list">
        {orders.length === 0 ? (
          <div className="glass" style={{ padding: 48, borderRadius: 16, textAlign: 'center', color: 'var(--text-secondary)' }}>
            <ShoppingCart size={48} style={{ opacity: 0.3, marginBottom: 16 }} />
            <p>No orders placed yet.</p>
          </div>
        ) : (
          orders.map((order) => (
            <div className="order-card glass" key={order.id}>
              <div className="order-header">
                <div>
                  <span className="order-id">Order #{order.id}</span>
                  <div className="order-date" style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 4 }}>
                    <Calendar size={13} />
                    {order.orderDate ? new Date(order.orderDate).toLocaleString('tr-TR') : 'Just now'}
                  </div>
                </div>
                <span className="order-status">{order.status}</span>
              </div>

              <div className="order-customer">
                <div style={{ display: 'flex', alignItems: 'center', gap: 24, flexWrap: 'wrap' }}>
                  <div>
                    <span className="order-customer-label" style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                      <User size={12} />
                      Customer
                    </span>
                    <span className="order-customer-info">{order.customerName}</span>
                  </div>
                  <div>
                    <span className="order-customer-label" style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                      <Mail size={12} />
                      Email
                    </span>
                    <span className="order-customer-info">{order.customerEmail}</span>
                  </div>
                </div>
              </div>

              <div style={{ marginTop: 16 }}>
                <span className="order-customer-label">Items Purchased</span>
                <div className="order-items-summary" style={{ marginTop: 8 }}>
                  {order.orderItems?.map((item) => (
                    <div className="order-item-row" key={item.id}>
                      <span>
                        {item.product?.name || `Product ID: ${item.productId}`} (x{item.quantity})
                      </span>
                      <span>
                        {item.price.toLocaleString('tr-TR', { style: 'currency', currency: 'TRY' })}
                      </span>
                    </div>
                  ))}
                  
                  <div className="order-total-row">
                    <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                      <DollarSign size={14} />
                      Total Amount Paid:
                    </span>
                    <span className="order-total-price">
                      {order.totalAmount.toLocaleString('tr-TR', { style: 'currency', currency: 'TRY' })}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
