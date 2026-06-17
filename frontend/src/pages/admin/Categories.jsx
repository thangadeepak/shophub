import React, { useState } from 'react';
import { Plus, Edit2, Trash2 } from 'lucide-react';

export default function Categories() {
  const [categories, setCategories] = useState([
    { id: '1', name: 'Electronics', image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=150', count: 12 },
    { id: '2', name: 'Fashion', image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=150', count: 8 },
    { id: '3', name: 'Home & Kitchen', image: 'https://images.unsplash.com/photo-1517256064527-09c53b2d0bc6?w=150', count: 15 },
    { id: '4', name: 'Mobile', image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=150', count: 6 }
  ]);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState(null);
  const [name, setName] = useState('');
  const [image, setImage] = useState('');

  const openAddModal = () => {
    setEditingCategory(null);
    setName('');
    setImage('');
    setIsModalOpen(true);
  };

  const openEditModal = (cat) => {
    setEditingCategory(cat);
    setName(cat.name);
    setImage(cat.image);
    setIsModalOpen(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingCategory) {
      setCategories(prev => prev.map(c => c.id === editingCategory.id ? { ...c, name, image } : c));
    } else {
      const newCat = {
        id: (categories.length + 1).toString(),
        name,
        image: image || 'https://via.placeholder.com/150',
        count: 0
      };
      setCategories(prev => [...prev, newCat]);
    }
    setIsModalOpen(false);
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this category?')) {
      setCategories(prev => prev.filter(c => c.id !== id));
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h2 style={{ fontSize: '1.75rem', fontWeight: 700 }}>Category Management</h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Configure store departments and filters</p>
        </div>
        <button className="btn btn-primary btn-sm" onClick={openAddModal}>
          <Plus size={16} /> Add Category
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '1.25rem' }}>
        {categories.map(cat => (
          <div key={cat.id} className="glass-card" style={{ padding: '1rem', display: 'flex', gap: '1rem', alignItems: 'center', position: 'relative' }}>
            <img src={cat.image} alt={cat.name} style={{ width: '60px', height: '60px', borderRadius: '8px', objectFit: 'cover', background: '#f5f5f5', border: '1px solid var(--border-color)' }} />
            <div style={{ flex: 1 }}>
              <h4 style={{ fontWeight: 600, fontSize: '1rem' }}>{cat.name}</h4>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{cat.count} Products linked</p>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
              <button className="btn btn-secondary btn-sm" style={{ padding: '0.3rem' }} onClick={() => openEditModal(cat)}>
                <Edit2 size={12} />
              </button>
              <button className="btn btn-danger btn-sm" style={{ padding: '0.3rem' }} onClick={() => handleDelete(cat.id)}>
                <Trash2 size={12} />
              </button>
            </div>
          </div>
        ))}
      </div>

      {isModalOpen && (
        <div className="modal-backdrop">
          <div className="modal-content">
            <button className="modal-close" onClick={() => setIsModalOpen(false)}>×</button>
            <h2>{editingCategory ? 'Edit Category' : 'Add Category'}</h2>
            <form onSubmit={handleSubmit} style={{ marginTop: '1rem' }}>
              <div className="form-group">
                <label className="form-label">Category Name</label>
                <input type="text" className="form-input" value={name} onChange={e => setName(e.target.value)} required />
              </div>
              <div className="form-group">
                <label className="form-label">Category Image URL</label>
                <input type="text" className="form-input" placeholder="https://example.com/image.jpg" value={image} onChange={e => setImage(e.target.value)} />
              </div>
              <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '1rem' }}>
                {editingCategory ? 'Save Changes' : 'Create Category'}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
