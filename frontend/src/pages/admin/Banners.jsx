import React, { useState } from 'react';
import { Image as ImageIcon, Eye, ToggleLeft, ToggleRight } from 'lucide-react';

export default function Banners() {
  const [banners, setBanners] = useState([
    { id: '1', name: 'Hero Banner', type: 'Main Slider', active: true, image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800' },
    { id: '2', name: 'Offer Banner', type: 'Sidebar Banner', active: true, image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800' },
    { id: '3', name: 'Festival Banner', type: 'Bottom Wide Banner', active: false, image: 'https://images.unsplash.com/photo-1517256064527-09c53b2d0bc6?w=800' }
  ]);

  const [previewBanner, setPreviewBanner] = useState(null);

  const toggleStatus = (id) => {
    setBanners(prev => prev.map(b => b.id === id ? { ...b, active: !b.active } : b));
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <div>
        <h2 style={{ fontSize: '1.75rem', fontWeight: 700 }}>Homepage Banner CMS</h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Configure active promo banners and hero carousel sliders</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: previewBanner ? '1.5fr 1.2fr' : '1fr', gap: '1.5rem' }}>
        {/* Banner Cards */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {banners.map(b => (
            <div key={b.id} className="glass-card" style={{ padding: '1.25rem', display: 'flex', gap: '1.25rem', alignItems: 'center', flexWrap: 'wrap' }}>
              <div style={{ width: '100px', height: '60px', borderRadius: '4px', overflow: 'hidden', background: '#eee', border: '1px solid var(--border-color)' }}>
                <img src={b.image} alt={b.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
              
              <div style={{ flex: 1 }}>
                <h4 style={{ fontWeight: 600, fontSize: '0.95rem' }}>{b.name}</h4>
                <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Type: {b.type}</p>
              </div>

              <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                <button
                  style={{ background: 'transparent', border: 'none', cursor: 'pointer', color: b.active ? 'var(--success)' : 'var(--text-muted)' }}
                  onClick={() => toggleStatus(b.id)}
                  title={b.active ? 'Disable Banner' : 'Enable Banner'}
                >
                  {b.active ? <ToggleRight size={36} /> : <ToggleLeft size={36} />}
                </button>

                <button className="btn btn-secondary btn-sm" style={{ display: 'inline-flex', gap: '0.25rem' }} onClick={() => setPreviewBanner(b)}>
                  <Eye size={14} /> Preview
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Live Preview Panel */}
        {previewBanner && (
          <div className="glass-card" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1.25rem', height: 'fit-content' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.75rem' }}>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 600 }}>Live Preview</h3>
              <button style={{ background: 'transparent', border: 'none', cursor: 'pointer', fontSize: '1.25rem', color: 'var(--text-secondary)' }} onClick={() => setPreviewBanner(null)}>×</button>
            </div>
            
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Current banner dimensions rendering model:</p>
            <div style={{ position: 'relative', width: '100%', aspectRatio: '1.8', borderRadius: '8px', overflow: 'hidden', border: '1px solid var(--border-color)' }}>
              <img src={previewBanner.image} alt={previewBanner.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              <div style={{ position: 'absolute', bottom: '10px', left: '10px', background: 'rgba(0,0,0,0.6)', color: 'white', padding: '0.25rem 0.5rem', borderRadius: '4px', fontSize: '0.75rem', fontWeight: 600 }}>
                {previewBanner.name} ({previewBanner.active ? 'Active' : 'Disabled'})
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
