import React, { useState } from 'react';
import { Plus, Trash2, Tag, Percent, Calendar, RefreshCcw } from 'lucide-react';

export default function Coupons() {
  const [coupons, setCoupons] = useState([
    { id: '1', code: 'WELCOME10', discount: 10, expiry: '2026-12-31', limit: 100, used: 24 },
    { id: '2', code: 'SUMMER20', discount: 20, expiry: '2026-08-31', limit: 50, used: 12 },
    { id: '3', code: 'NEWUSER50', discount: 50, expiry: '2026-06-30', limit: 200, used: 145 }
  ]);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [code, setCode] = useState('');
  const [discount, setDiscount] = useState('');
  const [expiry, setExpiry] = useState('');
  const [limit, setLimit] = useState('');

  const handleCreateCoupon = (e) => {
    e.preventDefault();
    if (!code || !discount) return;

    const newCoupon = {
      id: (coupons.length + 1).toString(),
      code: code.toUpperCase().replace(/\s+/g, ''),
      discount: Number(discount),
      expiry: expiry || 'N/A',
      limit: limit ? Number(limit) : 'Unlimited',
      used: 0
    };

    setCoupons(prev => [newCoupon, ...prev]);
    setIsModalOpen(false);
    setCode('');
    setDiscount('');
    setExpiry('');
    setLimit('');
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this coupon?')) {
      setCoupons(prev => prev.filter(c => c.id !== id));
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h2 style={{ fontSize: '1.75rem', fontWeight: 700 }}>Coupons & Promotions</h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Configure discount coupons and customer codes</p>
        </div>
        <button className="btn btn-primary btn-sm" onClick={() => setIsModalOpen(true)}>
          <Plus size={16} /> Create Coupon
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1.25rem' }}>
        {coupons.map(c => (
          <div key={c.id} className="glass-card" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem', borderTop: '4px solid var(--accent)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', background: 'var(--accent-light)', color: 'var(--accent)', padding: '0.25rem 0.75rem', borderRadius: '4px', fontFamily: 'monospace', fontWeight: 700, fontSize: '1.05rem' }}>
                <Tag size={16} />
                {c.code}
              </div>
              <button className="btn btn-danger btn-sm" style={{ padding: '0.3rem' }} onClick={() => handleDelete(c.id)}>
                <Trash2 size={12} />
              </button>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem' }}>
              <span style={{ color: 'var(--text-secondary)' }}>Discount Percentage:</span>
              <span style={{ fontWeight: 600, color: 'var(--success)' }}>{c.discount}% OFF</span>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem' }}>
              <span style={{ color: 'var(--text-secondary)' }}>Expiration Date:</span>
              <span>{c.expiry}</span>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem' }}>
              <span style={{ color: 'var(--text-secondary)' }}>Usage Limit:</span>
              <span>{c.used} / {c.limit} uses</span>
            </div>
          </div>
        ))}
      </div>

      {isModalOpen && (
        <div className="modal-backdrop">
          <div className="modal-content">
            <button className="modal-close" onClick={() => setIsModalOpen(false)}>×</button>
            <h2>Create New Coupon</h2>
            <form onSubmit={handleCreateCoupon} style={{ marginTop: '1rem' }}>
              <div className="form-group">
                <label className="form-label">Coupon Code</label>
                <input type="text" className="form-input" placeholder="e.g. FESTIVAL30" value={code} onChange={e => setCode(e.target.value)} required />
              </div>

              <div className="form-group">
                <label className="form-label">Discount Percentage (%)</label>
                <input type="number" className="form-input" min={1} max={100} value={discount} onChange={e => setDiscount(e.target.value)} required />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div className="form-group">
                  <label className="form-label">Expiry Date</label>
                  <input type="date" className="form-input" value={expiry} onChange={e => setExpiry(e.target.value)} />
                </div>
                <div className="form-group">
                  <label className="form-label">Usage Limit</label>
                  <input type="number" className="form-input" placeholder="e.g. 100" value={limit} onChange={e => setLimit(e.target.value)} />
                </div>
              </div>

              <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '1rem' }}>
                Generate Promo Code
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
