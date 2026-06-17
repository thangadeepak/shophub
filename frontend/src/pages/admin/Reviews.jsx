import React, { useState } from 'react';
import { Star, Check, X, Trash2 } from 'lucide-react';

export default function Reviews() {
  const [reviews, setReviews] = useState([
    { id: '1', product: 'Acoustic Wireless Headphones', customer: 'John Doe', rating: 5, comment: 'Amazing sound quality and battery life!', status: 'Approved' },
    { id: '2', product: 'Minimalist Smart Watch', customer: 'Alice Smith', rating: 4, comment: 'Good display, but step tracking is slightly off.', status: 'Pending' },
    { id: '3', product: 'Precision Drip Coffee Maker', customer: 'Bob Jones', rating: 2, comment: 'Tasted great at first but stopped brewing hot after a week.', status: 'Pending' }
  ]);

  const handleApprove = (id) => {
    setReviews(prev => prev.map(r => r.id === id ? { ...r, status: 'Approved' } : r));
  };

  const handleReject = (id) => {
    setReviews(prev => prev.map(r => r.id === id ? { ...r, status: 'Rejected' } : r));
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this review permanently?')) {
      setReviews(prev => prev.filter(r => r.id !== id));
    }
  };

  const renderStars = (rating) => {
    return [...Array(5)].map((_, i) => (
      <Star key={i} size={14} fill={i < rating ? '#ff9f00' : 'none'} stroke={i < rating ? '#ff9f00' : '#c2c2c2'} />
    ));
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <div>
        <h2 style={{ fontSize: '1.75rem', fontWeight: 700 }}>Reviews & Ratings Moderation</h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Approve, reject, or remove product feedback submissions</p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        {reviews.map(r => (
          <div key={r.id} className="glass-card" style={{ padding: '1.25rem', display: 'flex', flexDirection: 'column', gap: '0.75rem', borderLeft: r.status === 'Approved' ? '4px solid var(--success)' : r.status === 'Rejected' ? '4px solid var(--danger)' : '4px solid var(--warning)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem' }}>
              <div>
                <h4 style={{ fontWeight: 600, fontSize: '0.95rem' }}>{r.product}</h4>
                <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Submitted by: <span style={{ fontWeight: 500, color: 'var(--text-primary)' }}>{r.customer}</span></p>
              </div>
              <div style={{ display: 'flex', gap: '0.25rem', alignItems: 'center' }}>
                {renderStars(r.rating)}
              </div>
            </div>

            <p style={{ fontSize: '0.9rem', color: 'var(--text-primary)', fontStyle: 'italic', background: 'var(--bg-tertiary)', padding: '0.75rem', borderRadius: '4px' }}>
              "{r.comment}"
            </p>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
              <span className={`badge ${
                r.status === 'Approved' ? 'badge-success' :
                r.status === 'Rejected' ? 'badge-danger' : 'badge-warning'
              }`} style={{ fontSize: '0.75rem' }}>
                {r.status}
              </span>

              <div style={{ display: 'flex', gap: '0.5rem' }}>
                {r.status === 'Pending' && (
                  <>
                    <button className="btn btn-secondary btn-sm" style={{ display: 'inline-flex', gap: '0.25rem', borderColor: 'var(--success)', color: 'var(--success)' }} onClick={() => handleApprove(r.id)}>
                      <Check size={14} /> Approve
                    </button>
                    <button className="btn btn-secondary btn-sm" style={{ display: 'inline-flex', gap: '0.25rem', borderColor: 'var(--danger)', color: 'var(--danger)' }} onClick={() => handleReject(r.id)}>
                      <X size={14} /> Reject
                    </button>
                  </>
                )}
                <button className="btn btn-danger btn-sm" style={{ display: 'inline-flex', gap: '0.25rem' }} onClick={() => handleDelete(r.id)}>
                  <Trash2 size={14} /> Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
