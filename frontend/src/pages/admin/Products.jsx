import React, { useEffect, useState, useContext } from 'react';
import { AppContext } from '../../context/AppContext';
import { Plus, Edit2, Trash2, Search, SlidersHorizontal, Image as ImageIcon } from 'lucide-react';

export default function Products() {
  const {
    products,
    fetchProducts,
    addProductAdmin,
    updateProductAdmin,
    deleteProductAdmin,
    uploadImageAdmin
  } = useContext(AppContext);

  // Search & Filter State
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [brandFilter, setBrandFilter] = useState('All');
  const [sort, setSort] = useState('');

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [discountPrice, setDiscountPrice] = useState('');
  const [brand, setBrand] = useState('');
  const [category, setCategory] = useState('Electronics');
  const [sku, setSku] = useState('');
  const [countInStock, setCountInStock] = useState('');
  const [description, setDescription] = useState('');
  const [image, setImage] = useState('');
  const [status, setStatus] = useState('Active');
  const [uploadingImage, setUploadingImage] = useState(false);

  useEffect(() => {
    fetchProducts(search, categoryFilter, sort);
  }, [search, categoryFilter, sort]);

  // Unique categories & brands for filtering
  const categories = ['All', 'Electronics', 'Fashion', 'Home & Kitchen'];
  
  // Filter products locally for Brand just in case, since Brand filter is not a direct backend query param
  const filteredProducts = products.filter(p => {
    if (brandFilter === 'All') return true;
    return p.brand && p.brand.toLowerCase() === brandFilter.toLowerCase();
  });

  const uniqueBrands = ['All', ...new Set(products.map(p => p.brand).filter(Boolean))];

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setUploadingImage(true);
    const imageUrl = await uploadImageAdmin(file);
    if (imageUrl) {
      setImage(`http://localhost:5001${imageUrl}`);
    }
    setUploadingImage(false);
  };

  const openAddModal = () => {
    setEditingProduct(null);
    setName('');
    setPrice('');
    setDiscountPrice('');
    setBrand('');
    setCategory('Electronics');
    setSku('');
    setCountInStock('');
    setDescription('');
    setImage('');
    setStatus('Active');
    setIsModalOpen(true);
  };

  const openEditModal = (product) => {
    setEditingProduct(product);
    setName(product.name || '');
    setPrice(product.price || '');
    setDiscountPrice(product.discountPrice || '');
    setBrand(product.brand || '');
    setCategory(product.category || 'Electronics');
    setSku(product.sku || '');
    setCountInStock(product.countInStock || '');
    setDescription(product.description || '');
    setImage(product.image || '');
    setStatus(product.status || 'Active');
    setIsModalOpen(true);
  };

  const handleProductSubmit = async (e) => {
    e.preventDefault();
    const productData = {
      name,
      price: Number(price),
      discountPrice: discountPrice ? Number(discountPrice) : 0,
      brand,
      category,
      sku,
      countInStock: Number(countInStock),
      description,
      image,
      status,
    };

    let result;
    if (editingProduct) {
      result = await updateProductAdmin(editingProduct._id, productData);
    } else {
      result = await addProductAdmin(productData);
    }

    if (result) {
      setIsModalOpen(false);
      fetchProducts(search, categoryFilter, sort);
    }
  };

  const handleDeleteProduct = async (id) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      const success = await deleteProductAdmin(id);
      if (success) {
        fetchProducts(search, categoryFilter, sort);
      }
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h2 style={{ fontSize: '1.75rem', fontWeight: 700 }}>Products Management</h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Manage your product catalog</p>
        </div>
        <button className="btn btn-primary btn-sm" onClick={openAddModal}>
          <Plus size={16} /> Add Product
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="glass-card" style={{ padding: '1rem', display: 'flex', flexWrap: 'wrap', gap: '1rem', alignItems: 'center' }}>
        <div style={{ position: 'relative', flex: 1, minWidth: '240px' }}>
          <input
            type="text"
            className="form-input"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{ paddingLeft: '2.5rem' }}
          />
          <Search size={16} style={{ position: 'absolute', left: '0.85rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
        </div>

        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', alignItems: 'center' }}>
          <select className="form-input" value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)}>
            <option value="All">Category: All</option>
            {categories.filter(c => c !== 'All').map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>

          <select className="form-input" value={brandFilter} onChange={(e) => setBrandFilter(e.target.value)}>
            <option value="All">Brand: All</option>
            {uniqueBrands.filter(b => b !== 'All').map(b => (
              <option key={b} value={b}>{b}</option>
            ))}
          </select>

          <select className="form-input" value={sort} onChange={(e) => setSort(e.target.value)}>
            <option value="">Sort: Latest</option>
            <option value="priceAsc">Price: Low to High</option>
            <option value="priceDesc">Price: High to Low</option>
          </select>
        </div>
      </div>

      {/* Product Catalog Grid/Table */}
      <div className="glass-card table-container" style={{ padding: '1rem' }}>
        <table className="cart-table">
          <thead>
            <tr>
              <th>Product Details</th>
              <th>SKU / Brand</th>
              <th>Category</th>
              <th>Price (Discount)</th>
              <th>Stock</th>
              <th>Status</th>
              <th style={{ width: '110px' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredProducts.map((product) => (
              <tr key={product._id}>
                <td>
                  <div className="cart-item-info">
                    <img src={product.image} alt={product.name} className="cart-item-img" />
                    <div>
                      <p style={{ fontWeight: 600 }}>{product.name}</p>
                      <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>ID: {product._id}</p>
                    </div>
                  </div>
                </td>
                <td>
                  <div>
                    <p style={{ fontWeight: 500, fontSize: '0.85rem' }}>{product.sku || 'N/A'}</p>
                    <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{product.brand || 'No Brand'}</p>
                  </div>
                </td>
                <td>{product.category}</td>
                <td>
                  <div>
                    <span style={{ fontWeight: 600 }}>${product.price.toFixed(2)}</span>
                    {product.discountPrice > 0 && (
                      <p style={{ fontSize: '0.75rem', color: 'var(--success)' }}>-${product.discountPrice.toFixed(2)}</p>
                    )}
                  </div>
                </td>
                <td>{product.countInStock}</td>
                <td>
                  <span className={`badge ${
                    product.status === 'Active' ? 'badge-success' :
                    product.status === 'Draft' ? 'badge-warning' : 'badge-danger'
                  }`}>
                    {product.status || 'Active'}
                  </span>
                </td>
                <td>
                  <div style={{ display: 'flex', gap: '0.25rem' }}>
                    <button className="btn btn-secondary btn-sm" style={{ padding: '0.4rem' }} onClick={() => openEditModal(product)} title="Edit Product">
                      <Edit2 size={14} />
                    </button>
                    <button className="btn btn-danger btn-sm" style={{ padding: '0.4rem' }} onClick={() => handleDeleteProduct(product._id)} title="Delete Product">
                      <Trash2 size={14} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Modal for Add/Edit */}
      {isModalOpen && (
        <div className="modal-backdrop">
          <div className="modal-content" style={{ maxWidth: '650px' }}>
            <button className="modal-close" onClick={() => setIsModalOpen(false)}>×</button>
            <h2 style={{ marginBottom: '1.5rem' }}>{editingProduct ? 'Edit Product' : 'Add New Product'}</h2>
            
            <form onSubmit={handleProductSubmit}>
              <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '1rem' }}>
                <div className="form-group">
                  <label className="form-label">Product Name</label>
                  <input type="text" className="form-input" value={name} onChange={(e) => setName(e.target.value)} required />
                </div>
                <div className="form-group">
                  <label className="form-label">SKU Code</label>
                  <input type="text" className="form-input" placeholder="e.g. SKU-10293" value={sku} onChange={(e) => setSku(e.target.value)} />
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1rem' }}>
                <div className="form-group">
                  <label className="form-label">Price ($)</label>
                  <input type="number" step="0.01" className="form-input" value={price} onChange={(e) => setPrice(e.target.value)} required />
                </div>
                <div className="form-group">
                  <label className="form-label">Discount Value ($)</label>
                  <input type="number" step="0.01" className="form-input" value={discountPrice} onChange={(e) => setDiscountPrice(e.target.value)} />
                </div>
                <div className="form-group">
                  <label className="form-label">Stock Level</label>
                  <input type="number" className="form-input" value={countInStock} onChange={(e) => setCountInStock(e.target.value)} required />
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1rem' }}>
                <div className="form-group">
                  <label className="form-label">Category</label>
                  <select className="form-input" value={category} onChange={(e) => setCategory(e.target.value)}>
                    <option value="Electronics">Electronics</option>
                    <option value="Fashion">Fashion</option>
                    <option value="Home & Kitchen">Home & Kitchen</option>
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Brand</label>
                  <input type="text" className="form-input" placeholder="e.g. Sony" value={brand} onChange={(e) => setBrand(e.target.value)} />
                </div>
                <div className="form-group">
                  <label className="form-label">Status</label>
                  <select className="form-input" value={status} onChange={(e) => setStatus(e.target.value)}>
                    <option value="Active">Active</option>
                    <option value="Draft">Draft</option>
                    <option value="Out of Stock">Out of Stock</option>
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Description</label>
                <textarea className="form-input" rows="3" value={description} onChange={(e) => setDescription(e.target.value)} required></textarea>
              </div>

              <div className="form-group">
                <label className="form-label">Product Image (File or URL)</label>
                <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '0.5rem' }}>
                  <input type="file" accept="image/*" onChange={handleImageUpload} style={{ display: 'none' }} id="file-upload" />
                  <label htmlFor="file-upload" className="btn btn-secondary btn-sm" style={{ cursor: 'pointer', display: 'inline-flex', gap: '0.25rem', height: '38px', alignItems: 'center' }}>
                    <ImageIcon size={16} /> {uploadingImage ? 'Uploading...' : 'Choose File'}
                  </label>
                  <input type="text" className="form-input" style={{ flex: 1 }} placeholder="Or enter image URL" value={image} onChange={(e) => setImage(e.target.value)} required />
                </div>
                {image && (
                  <div style={{ marginTop: '0.5rem' }}>
                    <img src={image} alt="Preview" style={{ width: '60px', height: '60px', objectFit: 'cover', borderRadius: '4px', border: '1px solid var(--border-color)' }} />
                  </div>
                )}
              </div>

              <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '1rem' }} disabled={uploadingImage}>
                {editingProduct ? 'Save Changes' : 'Create Product'}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
