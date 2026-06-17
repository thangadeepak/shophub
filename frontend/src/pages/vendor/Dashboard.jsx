import React, { useEffect, useState, useContext } from 'react';
import { AppContext } from '../../context/AppContext';
import { Package, Inbox, AlertTriangle, Star, Plus, Eye, RefreshCw } from 'lucide-react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, LineChart, Line, Legend } from 'recharts';
import './Dashboard.css';

export default function Dashboard() {
  const { products, fetchProducts } = useContext(AppContext);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      await fetchProducts();
      setLoading(false);
    };
    load();
  }, []);

  // Calculate dynamic stats from real product data
  const activeProductsCount = products ? products.length : 0;
  const totalStockUnits = products ? products.reduce((acc, p) => acc + p.countInStock, 0) : 0;
  const lowStockCount = products ? products.filter(p => p.countInStock > 0 && p.countInStock <= 5).length : 0;
  const averageRating = 4.6; // Mock rating indicator

  // Prepare chart data from real products
  const stockLevelChartData = products ? products.slice(0, 6).map(p => ({
    name: p.name.length > 12 ? p.name.slice(0, 10) + '...' : p.name,
    stock: p.countInStock
  })) : [];

  const interestTrendData = [
    { name: 'Mon', Views: 120, Orders: 12 },
    { name: 'Tue', Views: 150, Orders: 22 },
    { name: 'Wed', Views: 220, Orders: 35 },
    { name: 'Thu', Views: 190, Orders: 28 },
    { name: 'Fri', Views: 280, Orders: 45 },
    { name: 'Sat', Views: 340, Orders: 55 },
    { name: 'Sun', Views: 310, Orders: 50 }
  ];

  return (
    <div className="vendor-dashboard-root">
      
      {/* Header section */}
      <div className="vendor-header-bar">
        <div className="vendor-header-title">
          <h1>Product Analytics</h1>
          <p>Monitor your inventory health, stock turnover, and catalogue performance</p>
        </div>

        <div className="vendor-header-actions">
          <button className="btn-vendor-primary" onClick={() => fetchProducts()} style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
            <RefreshCw size={14} className={loading ? 'animate-spin' : ''} /> Sync Catalogue
          </button>
        </div>
      </div>

      {/* KPI Cards row */}
      <div className="vendor-kpi-grid">
        {/* Active Products */}
        <div className="vendor-kpi-card">
          <div className="vendor-kpi-icon">
            <Package size={20} />
          </div>
          <div className="vendor-kpi-info">
            <span className="vendor-kpi-label">Active Products</span>
            <span className="vendor-kpi-value">{activeProductsCount}</span>
          </div>
        </div>

        {/* Total Stock */}
        <div className="vendor-kpi-card">
          <div className="vendor-kpi-icon" style={{ backgroundColor: '#ecfdf5', color: '#10b981' }}>
            <Inbox size={20} />
          </div>
          <div className="vendor-kpi-info">
            <span className="vendor-kpi-label">Total Stock Units</span>
            <span className="vendor-kpi-value">{totalStockUnits}</span>
          </div>
        </div>

        {/* Low Stock Warnings */}
        <div className="vendor-kpi-card" style={{ borderLeft: '4px solid #f59e0b' }}>
          <div className="vendor-kpi-icon" style={{ backgroundColor: '#fffbe6', color: '#f59e0b' }}>
            <AlertTriangle size={20} />
          </div>
          <div className="vendor-kpi-info">
            <span className="vendor-kpi-label">Low Stock Warns</span>
            <span className="vendor-kpi-value">{lowStockCount}</span>
          </div>
        </div>

        {/* Avg Rating */}
        <div className="vendor-kpi-card">
          <div className="vendor-kpi-icon" style={{ backgroundColor: '#ecfdf5', color: '#f59e0b' }}>
            <Star size={20} style={{ fill: '#f59e0b' }} />
          </div>
          <div className="vendor-kpi-info">
            <span className="vendor-kpi-label">Average Rating</span>
            <span className="vendor-kpi-value">{averageRating} ★</span>
          </div>
        </div>
      </div>

      {/* Product Charts Row */}
      <div className="vendor-charts-grid">
        
        {/* Stock levels bar chart */}
        <div className="vendor-card">
          <h3 className="vendor-card-title">Stock Levels by Product</h3>
          <div style={{ height: '220px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={stockLevelChartData} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0fdf4" />
                <XAxis dataKey="name" stroke="#047857" fontSize={10} tickLine={false} />
                <YAxis stroke="#047857" fontSize={10} tickLine={false} />
                <Tooltip contentStyle={{ background: '#ffffff', border: '1px solid #10b981', borderRadius: '4px', fontSize: '11px', color: '#064e3b' }} />
                <Bar dataKey="stock" fill="#10b981" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Views vs Sales line chart */}
        <div className="vendor-card">
          <h3 className="vendor-card-title">Views vs Orders</h3>
          <div style={{ height: '220px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={interestTrendData} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0fdf4" />
                <XAxis dataKey="name" stroke="#047857" fontSize={10} tickLine={false} />
                <YAxis stroke="#047857" fontSize={10} tickLine={false} />
                <Tooltip />
                <Legend iconSize={8} wrapperStyle={{ fontSize: '10px' }} />
                <Line type="monotone" name="Views" dataKey="Views" stroke="#3b82f6" strokeWidth={2} dot={false} />
                <Line type="monotone" name="Orders" dataKey="Orders" stroke="#10b981" strokeWidth={2.5} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>

      {/* Catalogue List Table */}
      <div className="vendor-card">
        <h3 className="vendor-card-title">Inventory Stock Ledger</h3>
        <div className="vendor-table-wrapper">
          <table className="vendor-table">
            <thead>
              <tr>
                <th>Product Name</th>
                <th>Category</th>
                <th>Price</th>
                <th>Units in Stock</th>
                <th>Ledger Status</th>
              </tr>
            </thead>
            <tbody>
              {products && products.length > 0 ? (
                products.map(p => (
                  <tr key={p._id}>
                    <td style={{ fontWeight: 600 }}>{p.name}</td>
                    <td>{p.category}</td>
                    <td style={{ fontWeight: 600 }}>${p.price.toFixed(2)}</td>
                    <td style={{ fontWeight: 700 }}>{p.countInStock}</td>
                    <td>
                      <span className={`vendor-badge ${
                        p.countInStock > 5 ? 'in-stock' :
                        p.countInStock > 0 ? 'low-stock' : 'out-of-stock'
                      }`}>
                        {p.countInStock > 5 ? 'In Stock' :
                         p.countInStock > 0 ? 'Low Stock' : 'Out of Stock'}
                      </span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" style={{ textAlign: 'center', padding: '2rem', color: '#047857' }}>No products registered.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}
