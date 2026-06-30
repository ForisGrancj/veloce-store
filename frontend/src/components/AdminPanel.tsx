import React, { useState } from 'react';
import { Plus, Edit2, Trash2, X, RefreshCw } from 'lucide-react';
import type { Product } from '../types';

interface AdminPanelProps {
  products: Product[];
  onAddProduct: (product: Omit<Product, 'id'>) => Promise<void>;
  onUpdateProduct: (product: Product) => Promise<void>;
  onDeleteProduct: (id: number) => Promise<void>;
  onRefresh: () => void;
}

export const AdminPanel: React.FC<AdminPanelProps> = ({
  products,
  onAddProduct,
  onUpdateProduct,
  onDeleteProduct,
  onRefresh,
}) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [productToDelete, setProductToDelete] = useState<Product | null>(null);
  const [loading, setLoading] = useState(false);

  // Form State
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState(0);
  const [category, setCategory] = useState('Electronics');
  const [imageUrl, setImageUrl] = useState('');
  const [stock, setStock] = useState(10);

  const openAddModal = () => {
    setEditingProduct(null);
    setName('');
    setDescription('');
    setPrice(0);
    setCategory('Electronics');
    setImageUrl('');
    setStock(10);
    setIsModalOpen(true);
  };

  const openEditModal = (product: Product) => {
    setEditingProduct(product);
    setName(product.name);
    setDescription(product.description);
    setPrice(product.price);
    setCategory(product.category);
    setImageUrl(product.imageUrl);
    setStock(product.stock);
    setIsModalOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !description || price <= 0 || !imageUrl || stock < 0) return;

    setLoading(true);
    try {
      if (editingProduct) {
        await onUpdateProduct({
          id: editingProduct.id,
          name,
          description,
          price,
          category,
          imageUrl,
          stock,
        });
      } else {
        await onAddProduct({
          name,
          description,
          price,
          category,
          imageUrl,
          stock,
        });
      }
      setIsModalOpen(false);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="admin-container">
      <div className="admin-header">
        <h1>Product Management</h1>
        <div style={{ display: 'flex', gap: 12 }}>
          <button className="btn-secondary" onClick={onRefresh} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <RefreshCw size={16} />
            Refresh
          </button>
          <button className="btn-primary" onClick={openAddModal}>
            <Plus size={18} />
            Add Product
          </button>
        </div>
      </div>

      <div className="table-responsive glass">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Image</th>
              <th>Name</th>
              <th>Category</th>
              <th>Price</th>
              <th>Stock</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.length === 0 ? (
              <tr>
                <td colSpan={6} style={{ textAlign: 'center', padding: 32 }}>
                  No products found. Add some products to get started.
                </td>
              </tr>
            ) : (
              products.map((product) => (
                <tr key={product.id}>
                  <td>
                    <img
                      src={product.imageUrl}
                      alt={product.name}
                      className="table-img"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src =
                          'https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=600&auto=format&fit=crop';
                      }}
                    />
                  </td>
                  <td style={{ fontWeight: 600 }}>{product.name}</td>
                  <td>
                    <span className="category-chip" style={{ padding: '4px 12px', fontSize: 12 }}>
                      {product.category}
                    </span>
                  </td>
                  <td style={{ fontWeight: 700, color: 'var(--accent-cyan)' }}>
                    {product.price.toLocaleString('tr-TR', { style: 'currency', currency: 'TRY' })}
                  </td>
                  <td style={{ fontWeight: 600, color: product.stock <= 3 ? '#ff4d4f' : 'inherit' }}>
                    {product.stock}
                  </td>
                  <td>
                    <div className="action-buttons">
                      <button
                        className="btn-icon edit"
                        onClick={() => openEditModal(product)}
                        title="Edit Product"
                      >
                        <Edit2 size={16} />
                      </button>
                      <button
                        className="btn-icon delete"
                        onClick={() => setProductToDelete(product)}
                        title="Delete Product"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {isModalOpen && (
        <div className="modal-overlay">
          <div className="modal-content glass">
            <h3 className="modal-title">{editingProduct ? 'Edit Product' : 'Add New Product'}</h3>
            <button
              className="btn-close"
              onClick={() => setIsModalOpen(false)}
              style={{ position: 'absolute', top: 20, right: 20 }}
            >
              <X size={18} />
            </button>

            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Product Name</label>
                <input
                  type="text"
                  className="form-input"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Mechanical Keyboard"
                  disabled={loading}
                />
              </div>

              <div className="form-group">
                <label>Description</label>
                <textarea
                  className="form-input"
                  required
                  rows={3}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Describe the product details..."
                  disabled={loading}
                  style={{ resize: 'vertical', fontFamily: 'inherit' }}
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Price (TRY)</label>
                  <input
                    type="number"
                    step="0.01"
                    className="form-input"
                    required
                    value={price || ''}
                    onChange={(e) => setPrice(parseFloat(e.target.value))}
                    placeholder="1299.50"
                    disabled={loading}
                  />
                </div>
                <div className="form-group">
                  <label>Initial Stock</label>
                  <input
                    type="number"
                    className="form-input"
                    required
                    value={stock}
                    onChange={(e) => setStock(parseInt(e.target.value))}
                    placeholder="10"
                    disabled={loading}
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Category</label>
                  <select
                    className="form-input"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    disabled={loading}
                    style={{ background: '#1f2833' }}
                  >
                    <option value="Electronics">Electronics</option>
                    <option value="Home & Living">Home & Living</option>
                    <option value="Accessories">Accessories</option>
                    <option value="Clothing">Clothing</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Image URL</label>
                  <input
                    type="text"
                    className="form-input"
                    required
                    value={imageUrl}
                    onChange={(e) => setImageUrl(e.target.value)}
                    placeholder="https://images.unsplash.com/..."
                    disabled={loading}
                  />
                </div>
              </div>

              <div className="modal-actions">
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={() => setIsModalOpen(false)}
                  disabled={loading}
                >
                  Cancel
                </button>
                <button type="submit" className="btn-primary" disabled={loading}>
                  {loading ? 'Saving...' : 'Save Product'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {productToDelete && (
        <div className="modal-overlay">
          <div className="modal-content glass" style={{ width: '400px' }}>
            <h3 className="modal-title" style={{ color: '#ff4d4f' }}>Delete Product</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '14px', marginBottom: '24px' }}>
              Are you sure you want to delete <strong>{productToDelete.name}</strong>? This action cannot be undone.
            </p>
            <div className="modal-actions">
              <button
                className="btn-secondary"
                onClick={() => setProductToDelete(null)}
                disabled={loading}
              >
                Cancel
              </button>
              <button
                className="btn-primary"
                style={{ background: 'linear-gradient(135deg, #ff4d4f, #ff7875)', color: 'white' }}
                onClick={async () => {
                  setLoading(true);
                  try {
                    await onDeleteProduct(productToDelete.id);
                    setProductToDelete(null);
                  } finally {
                    setLoading(false);
                  }
                }}
                disabled={loading}
              >
                {loading ? 'Deleting...' : 'Delete'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
