import React, { useEffect, useState, useContext } from 'react';
import { AppContext } from '../context/AppContext';
import { Users, ShoppingCart, DollarSign, Package, Plus, Edit2, Trash2, ShieldAlert, CheckCircle } from 'lucide-react';

export default function Admin() {
  const {
    fetchDashboardStats,
    products,
    fetchProducts,
    addProductAdmin,
    updateProductAdmin,
    deleteProductAdmin,
    getUsersAdmin,
    toggleBlockUserAdmin,
    fetchOrdersAdmin,
    updateOrderStatusAdmin,
    uploadImageAdmin,
    loading: contextLoading,
  } = useContext(AppContext);

  const [activeSubTab, setActiveSubTab] = useState('dashboard');
  const [stats, setStats] = useState(null);
  const [adminUsers, setAdminUsers] = useState([]);
  const [adminOrders, setAdminOrders] = useState([]);
  
  // Product Form Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [category, setCategory] = useState('Electronics');
  const [countInStock, setCountInStock] = useState('');
  const [description, setDescription] = useState('');
  const [image, setImage] = useState('');
  const [uploadingImage, setUploadingImage] = useState(false);

  // Load appropriate data when tab changes
  useEffect(() => {
    if (activeSubTab === 'dashboard') {
      loadDashboardStats();
    } else if (activeSubTab === 'products') {
      fetchProducts();
    } else if (activeSubTab === 'users') {
      loadUsers();
    } else if (activeSubTab === 'orders') {
      loadOrders();
    }
  }, [activeSubTab]);

  const loadDashboardStats = async () => {
    const data = await fetchDashboardStats();
    if (data) setStats(data);
  };

  const loadUsers = async () => {
    const data = await getUsersAdmin();
    setAdminUsers(data);
  };

  const loadOrders = async () => {
    const data = await fetchOrdersAdmin();
    setAdminOrders(data);
  };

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
    setCategory('Electronics');
    setCountInStock('');
    setDescription('');
    setImage('');
    setIsModalOpen(true);
  };

  const openEditModal = (product) => {
    setEditingProduct(product);
    setName(product.name);
    setPrice(product.price);
    setCategory(product.category);
    setCountInStock(product.countInStock);
    setDescription(product.description);
    setImage(product.image);
    setIsModalOpen(true);
  };

  const handleProductSubmit = async (e) => {
    e.preventDefault();
    const productData = {
      name,
      price: Number(price),
      category,
      countInStock: Number(countInStock),
      description,
      image,
    };

    let result;
    if (editingProduct) {
      result = await updateProductAdmin(editingProduct._id, productData);
    } else {
      result = await addProductAdmin(productData);
    }

    if (result) {
      setIsModalOpen(false);
      fetchProducts();
      loadDashboardStats();
    }
  };

  const handleDeleteProduct = async (id) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      const success = await deleteProductAdmin(id);
      if (success) {
        fetchProducts();
        loadDashboardStats();
      }
    }
  };

  const handleToggleBlock = async (userId) => {
    const updated = await toggleBlockUserAdmin(userId);
    if (updated) {
      loadUsers();
      loadDashboardStats();
    }
  };

  const handleStatusChange = async (orderId, newStatus) => {
    const success = await updateOrderStatusAdmin(orderId, newStatus);
    if (success) {
      loadOrders();
      loadDashboardStats();
    }
  };

  return (
    <div className="admin-section">
      <div className="section-header">
        <h1>Admin Control Panel</h1>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <button
            className={`btn ${activeSubTab === 'dashboard' ? 'btn-primary' : 'btn-secondary'} btn-sm`}
            onClick={() => setActiveSubTab('dashboard')}
          >
            Dashboard
          </button>
          <button
            className={`btn ${activeSubTab === 'products' ? 'btn-primary' : 'btn-secondary'} btn-sm`}
            onClick={() => setActiveSubTab('products')}
          >
            Products
          </button>
          <button
            className={`btn ${activeSubTab === 'users' ? 'btn-primary' : 'btn-secondary'} btn-sm`}
            onClick={() => setActiveSubTab('users')}
          >
            Users
          </button>
          <button
            className={`btn ${activeSubTab === 'orders' ? 'btn-primary' : 'btn-secondary'} btn-sm`}
            onClick={() => setActiveSubTab('orders')}
          >
            Orders
          </button>
        </div>
      </div>

      {activeSubTab === 'dashboard' && stats && (
        <div>
          <div className="dashboard-grid">
            <div className="glass-card stat-card">
              <div className="stat-icon"><Users size={24} /></div>
              <div>
                <p className="stat-value">{stats.totalUsers}</p>
                <p className="stat-label">Total Users</p>
              </div>
            </div>
            <div className="glass-card stat-card">
              <div className="stat-icon"><Package size={24} /></div>
              <div>
                <p className="stat-value">{stats.totalProducts}</p>
                <p className="stat-label">Total Products</p>
              </div>
            </div>
            <div className="glass-card stat-card">
              <div className="stat-icon"><ShoppingCart size={24} /></div>
              <div>
                <p className="stat-value">{stats.totalOrders}</p>
                <p className="stat-label">Total Orders</p>
              </div>
            </div>
            <div className="glass-card stat-card">
              <div className="stat-icon"><DollarSign size={24} /></div>
              <div>
                <p className="stat-value">${stats.totalRevenue.toFixed(2)}</p>
                <p className="stat-label">Total Revenue</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeSubTab === 'products' && (
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
            <h3>Product Catalog</h3>
            <button className="btn btn-primary btn-sm" onClick={openAddModal}>
              <Plus size={16} /> Add Product
            </button>
          </div>

          <div className="glass-card table-container" style={{ padding: '1rem' }}>
            <table className="cart-table">
              <thead>
                <tr>
                  <th>Product</th>
                  <th>Category</th>
                  <th>Price</th>
                  <th>Stock</th>
                  <th style={{ width: '120px' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {products.map((product) => (
                  <tr key={product._id}>
                    <td>
                      <div className="cart-item-info">
                        <img src={product.image} alt={product.name} className="cart-item-img" />
                        <span>{product.name}</span>
                      </div>
                    </td>
                    <td>{product.category}</td>
                    <td>${product.price.toFixed(2)}</td>
                    <td>{product.countInStock}</td>
                    <td>
                      <div style={{ display: 'flex', gap: '0.5rem' }}>
                        <button
                          className="btn btn-secondary btn-sm"
                          style={{ padding: '0.4rem' }}
                          onClick={() => openEditModal(product)}
                          title="Edit Product"
                        >
                          <Edit2 size={14} />
                        </button>
                        <button
                          className="btn btn-danger btn-sm"
                          style={{ padding: '0.4rem' }}
                          onClick={() => handleDeleteProduct(product._id)}
                          title="Delete Product"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeSubTab === 'users' && (
        <div>
          <h3>User Administration</h3>
          <div className="glass-card table-container" style={{ padding: '1rem', marginTop: '1rem' }}>
            <table className="cart-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Admin</th>
                  <th>Status</th>
                  <th style={{ width: '150px' }}>Action</th>
                </tr>
              </thead>
              <tbody>
                {adminUsers.map((u) => (
                  <tr key={u._id}>
                    <td style={{ fontFamily: 'monospace', fontSize: '0.8rem' }}>{u._id}</td>
                    <td>{u.name}</td>
                    <td>{u.email}</td>
                    <td>
                      {u.isAdmin ? (
                        <span style={{ color: 'var(--success)', fontWeight: 600 }}>Yes</span>
                      ) : (
                        <span>No</span>
                      )}
                    </td>
                    <td>
                      <span className={`badge ${u.isBlocked ? 'badge-danger' : 'badge-success'}`}>
                        {u.isBlocked ? 'Blocked' : 'Active'}
                      </span>
                    </td>
                    <td>
                      {!u.isAdmin && (
                        <button
                          className={`btn ${u.isBlocked ? 'btn-primary' : 'btn-danger'} btn-sm`}
                          style={{ width: '100%', padding: '0.3rem 0.6rem' }}
                          onClick={() => handleToggleBlock(u._id)}
                        >
                          {u.isBlocked ? 'Unblock User' : 'Block User'}
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeSubTab === 'orders' && (
        <div>
          <h3>Order Management</h3>
          <div className="glass-card table-container" style={{ padding: '1rem', marginTop: '1rem' }}>
            <table className="cart-table">
              <thead>
                <tr>
                  <th>Order ID</th>
                  <th>Customer</th>
                  <th>Date</th>
                  <th>Total</th>
                  <th>Status</th>
                  <th style={{ width: '180px' }}>Change Status</th>
                </tr>
              </thead>
              <tbody>
                {adminOrders.map((order) => (
                  <tr key={order._id}>
                    <td style={{ fontFamily: 'monospace', fontSize: '0.8rem' }}>{order._id}</td>
                    <td>
                      <div>
                        <p style={{ fontWeight: 600 }}>{order.user?.name || 'Deleted User'}</p>
                        <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{order.user?.email || ''}</p>
                      </div>
                    </td>
                    <td>{new Date(order.createdAt).toLocaleDateString()}</td>
                    <td>${order.totalPrice.toFixed(2)}</td>
                    <td>
                      <span className={`badge ${
                        order.status === 'Delivered' ? 'badge-success' : 
                        order.status === 'Cancelled' ? 'badge-danger' : 
                        order.status === 'Processing' ? 'badge-info' : 
                        order.status === 'Shipped' ? 'badge-warning' : 'badge-warning'
                      }`}>
                        {order.status}
                      </span>
                    </td>
                    <td>
                      <select
                        className="cart-qty-select"
                        style={{ width: '100%' }}
                        value={order.status}
                        onChange={(e) => handleStatusChange(order._id, e.target.value)}
                      >
                        <option value="Pending">Pending</option>
                        <option value="Processing">Processing</option>
                        <option value="Shipped">Shipped</option>
                        <option value="Delivered">Delivered</option>
                        <option value="Cancelled">Cancelled</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Modal Form for Add/Edit Product */}
      {isModalOpen && (
        <div className="modal-backdrop">
          <div className="modal-content">
            <button className="modal-close" onClick={() => setIsModalOpen(false)}>×</button>
            <h2 style={{ marginBottom: '1.5rem' }}>
              {editingProduct ? 'Edit Product' : 'Add New Product'}
            </h2>

            <form onSubmit={handleProductSubmit}>
              <div className="form-group">
                <label className="form-label">Product Name</label>
                <input
                  type="text"
                  className="form-input"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div className="form-group">
                  <label className="form-label">Price ($)</label>
                  <input
                    type="number"
                    step="0.01"
                    className="form-input"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Stock Level</label>
                  <input
                    type="number"
                    className="form-input"
                    value={countInStock}
                    onChange={(e) => setCountInStock(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Category</label>
                <select
                  className="form-input"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                >
                  <option value="Electronics">Electronics</option>
                  <option value="Fashion">Fashion</option>
                  <option value="Home & Kitchen">Home & Kitchen</option>
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Description</label>
                <textarea
                  className="form-input"
                  rows="3"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  style={{ resize: 'vertical' }}
                  required
                ></textarea>
              </div>

              <div className="form-group">
                <label className="form-label">Product Image (File Upload or URL)</label>
                <input
                  type="file"
                  accept="image/*"
                  className="form-input"
                  onChange={handleImageUpload}
                  style={{ marginBottom: '0.75rem' }}
                />
                <input
                  type="text"
                  className="form-input"
                  placeholder="Or enter direct image URL"
                  value={image}
                  onChange={(e) => setImage(e.target.value)}
                  required
                />
                {uploadingImage && (
                  <p style={{ fontSize: '0.85rem', color: 'var(--accent)', marginTop: '0.5rem' }}>Uploading image...</p>
                )}
                {image && (
                  <div style={{ marginTop: '1rem' }}>
                    <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>Preview:</p>
                    <img src={image} alt="Preview" style={{ width: '80px', height: '80px', objectFit: 'cover', borderRadius: '4px', border: '1px solid var(--border-color)' }} />
                  </div>
                )}
              </div>

              <button
                type="submit"
                className="btn btn-primary"
                style={{ width: '100%', marginTop: '1rem' }}
                disabled={uploadingImage}
              >
                {editingProduct ? 'Save Changes' : 'Create Product'}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
