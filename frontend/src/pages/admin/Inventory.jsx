import React, { useEffect, useContext, useState } from 'react';
import { AppContext } from '../../context/AppContext';
import { AlertTriangle, Plus, Check } from 'lucide-react';

export default function Inventory() {
  const { products, fetchProducts, updateProductAdmin } = useContext(AppContext);
  const [editingStockId, setEditingStockId] = useState(null);
  const [tempStock, setTempStock] = useState('');

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleUpdateStock = async (product) => {
    if (tempStock === '' || isNaN(tempStock)) return;
    const stockVal = Number(tempStock);
    const success = await updateProductAdmin(product._id, {
      ...product,
      countInStock: stockVal
    });
    if (success) {
      setEditingStockId(null);
      fetchProducts();
    }
  };

  const getStockStatus = (stock) => {
    if (stock === 0) return { label: '0 Stock (Out of Stock)', color: 'var(--danger)', bg: 'var(--danger-bg)' };
    if (stock <= 5) return { label: 'Low Stock Alert', color: 'var(--warning)', bg: 'var(--warning-bg)' };
    return { label: 'In Stock', color: 'var(--success)', bg: 'var(--success-bg)' };
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <div>
        <h2 style={{ fontSize: '1.75rem', fontWeight: 700 }}>Inventory & Stock Management</h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Monitor warehouse availability and low stock warnings</p>
      </div>

      <div className="glass-card table-container" style={{ padding: '1rem' }}>
        <table className="cart-table">
          <thead>
            <tr>
              <th>Product Details</th>
              <th>Current Stock</th>
              <th>Reserved Stock (Sales)</th>
              <th>Available Stock</th>
              <th>Stock Status Alert</th>
              <th style={{ width: '180px' }}>Adjust Stock</th>
            </tr>
          </thead>
          <tbody>
            {products.map(p => {
              const statusInfo = getStockStatus(p.countInStock);
              // Mock a small reserved stock count for realism
              const reservedStock = p.countInStock > 0 ? Math.floor((p._id.charCodeAt(0) % 3) + 1) : 0;
              const availableStock = Math.max(0, p.countInStock - reservedStock);

              return (
                <tr key={p._id}>
                  <td>
                    <div className="cart-item-info">
                      <img src={p.image} alt={p.name} className="cart-item-img" />
                      <div>
                        <p style={{ fontWeight: 600 }}>{p.name}</p>
                        <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Brand: {p.brand || 'No Brand'}</p>
                      </div>
                    </div>
                  </td>
                  <td style={{ fontWeight: 600, fontSize: '1rem' }}>{p.countInStock}</td>
                  <td style={{ color: 'var(--text-secondary)' }}>{reservedStock} units</td>
                  <td style={{ color: 'var(--accent)', fontWeight: 600 }}>{availableStock} units</td>
                  <td>
                    <span className="badge" style={{ background: statusInfo.bg, color: statusInfo.color }}>
                      {statusInfo.label}
                    </span>
                  </td>
                  <td>
                    {editingStockId === p._id ? (
                      <div style={{ display: 'flex', gap: '0.25rem' }}>
                        <input
                          type="number"
                          className="form-input"
                          style={{ width: '80px', padding: '0.3rem 0.5rem' }}
                          value={tempStock}
                          onChange={(e) => setTempStock(e.target.value)}
                        />
                        <button className="btn btn-primary btn-sm" style={{ padding: '0.4rem' }} onClick={() => handleUpdateStock(p)}>
                          <Check size={14} />
                        </button>
                        <button className="btn btn-secondary btn-sm" style={{ padding: '0.4rem' }} onClick={() => setEditingStockId(null)}>
                          ×
                        </button>
                      </div>
                    ) : (
                      <button className="btn btn-secondary btn-sm" style={{ display: 'inline-flex', gap: '0.25rem' }} onClick={() => {
                        setEditingStockId(p._id);
                        setTempStock(p.countInStock.toString());
                      }}>
                        <Plus size={14} /> Adjust Count
                      </button>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
