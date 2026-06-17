import React, { useEffect, useState, useContext } from 'react';
import { AppContext } from '../../context/AppContext';
import { Eye, Check, Package as PackIcon, Truck, CheckCircle2, XCircle, Download } from 'lucide-react';

export default function Orders() {
  const { fetchOrdersAdmin, updateOrderStatusAdmin } = useContext(AppContext);
  const [orders, setOrders] = useState([]);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [activeTab, setActiveTab] = useState('All');

  const tabs = ['All', 'Pending', 'Confirmed', 'Packed', 'Shipped', 'Delivered', 'Cancelled', 'Returned', 'Refunded'];

  const loadOrders = async () => {
    const data = await fetchOrdersAdmin();
    if (data) setOrders(data);
  };

  useEffect(() => {
    loadOrders();
  }, []);

  const handleStatusUpdate = async (orderId, newStatus) => {
    const success = await updateOrderStatusAdmin(orderId, newStatus);
    if (success) {
      loadOrders();
      if (selectedOrder && selectedOrder._id === orderId) {
        setSelectedOrder(prev => ({ ...prev, status: newStatus }));
      }
    }
  };

  const filteredOrders = orders.filter(o => {
    if (activeTab === 'All') return true;
    return o.status === activeTab;
  });

  // Export orders to CSV
  const handleExportCSV = () => {
    if (filteredOrders.length === 0) return;
    const headers = ['Order ID', 'Customer Name', 'Email', 'Total Price', 'Status', 'Date'];
    const rows = filteredOrders.map(o => [
      o._id,
      o.user?.name || 'Guest',
      o.user?.email || 'N/A',
      o.totalPrice,
      o.status,
      new Date(o.createdAt).toLocaleDateString()
    ]);

    const csvContent = "data:text/csv;charset=utf-8," 
      + [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
    
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `orders_${activeTab.toLowerCase()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h2 style={{ fontSize: '1.75rem', fontWeight: 700 }}>Order Logistics</h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Fulfill client orders and monitor shipping statuses</p>
        </div>
        <button className="btn btn-secondary btn-sm" onClick={handleExportCSV} disabled={filteredOrders.length === 0}>
          <Download size={16} /> Export CSV
        </button>
      </div>

      {/* Tabs */}
      <div style={{ display: 'flex', gap: '0.25rem', overflowX: 'auto', paddingBottom: '0.5rem', borderBottom: '1px solid var(--border-color)' }}>
        {tabs.map(tab => (
          <button
            key={tab}
            className={`btn ${activeTab === tab ? 'btn-primary' : 'btn-secondary'} btn-sm`}
            style={{ borderRadius: '24px', padding: '0.4rem 1rem', whiteSpace: 'nowrap' }}
            onClick={() => setActiveTab(tab)}
          >
            {tab}
          </button>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: selectedOrder ? '1.5fr 1fr' : '1fr', gap: '1.5rem' }}>
        {/* Orders Table */}
        <div className="glass-card table-container" style={{ padding: '1rem' }}>
          <table className="cart-table">
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Customer</th>
                <th>Date</th>
                <th>Total</th>
                <th>Status</th>
                <th style={{ width: '80px' }}>Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredOrders.map(o => (
                <tr key={o._id} style={{ cursor: 'pointer', background: selectedOrder?._id === o._id ? 'var(--bg-tertiary)' : '' }} onClick={() => setSelectedOrder(o)}>
                  <td style={{ fontFamily: 'monospace', fontSize: '0.85rem' }}>#{o._id.slice(-8)}</td>
                  <td>
                    <div>
                      <p style={{ fontWeight: 600 }}>{o.user?.name || 'Guest'}</p>
                      <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{o.user?.email || 'N/A'}</p>
                    </div>
                  </td>
                  <td>{new Date(o.createdAt).toLocaleDateString()}</td>
                  <td style={{ fontWeight: 600 }}>${o.totalPrice.toFixed(2)}</td>
                  <td>
                    <span className={`badge ${
                      o.status === 'Delivered' ? 'badge-success' :
                      o.status === 'Cancelled' ? 'badge-danger' :
                      o.status === 'Shipped' ? 'badge-info' : 'badge-warning'
                    }`}>
                      {o.status}
                    </span>
                  </td>
                  <td>
                    <button className="btn btn-secondary btn-sm" style={{ padding: '0.35rem' }} onClick={(e) => { e.stopPropagation(); setSelectedOrder(o); }}>
                      <Eye size={14} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Order Details Panel */}
        {selectedOrder && (
          <div className="glass-card" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1.25rem', height: 'fit-content' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.75rem' }}>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 600 }}>Order Details</h3>
              <button style={{ background: 'transparent', border: 'none', cursor: 'pointer', fontSize: '1.25rem', color: 'var(--text-secondary)' }} onClick={() => setSelectedOrder(null)}>×</button>
            </div>

            <div>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', textTransform: 'uppercase' }}>Order ID</p>
              <p style={{ fontFamily: 'monospace', fontSize: '0.9rem', fontWeight: 600 }}>{selectedOrder._id}</p>
            </div>

            {/* Quick Actions Flow */}
            <div>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', textTransform: 'uppercase', marginBottom: '0.5rem' }}>Logistics State Management</p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                {selectedOrder.status === 'Pending' && (
                  <button className="btn btn-primary btn-sm" onClick={() => handleStatusUpdate(selectedOrder._id, 'Confirmed')}>
                    <Check size={14} /> Confirm
                  </button>
                )}
                {selectedOrder.status === 'Confirmed' && (
                  <button className="btn btn-primary btn-sm" onClick={() => handleStatusUpdate(selectedOrder._id, 'Packed')}>
                    <PackIcon size={14} /> Pack Order
                  </button>
                )}
                {selectedOrder.status === 'Packed' && (
                  <button className="btn btn-primary btn-sm" onClick={() => handleStatusUpdate(selectedOrder._id, 'Shipped')}>
                    <Truck size={14} /> Ship Order
                  </button>
                )}
                {selectedOrder.status === 'Shipped' && (
                  <button className="btn btn-primary btn-sm" onClick={() => handleStatusUpdate(selectedOrder._id, 'Delivered')}>
                    <CheckCircle2 size={14} /> Deliver
                  </button>
                )}
                
                {selectedOrder.status !== 'Delivered' && selectedOrder.status !== 'Cancelled' && (
                  <button className="btn btn-danger btn-sm" onClick={() => handleStatusUpdate(selectedOrder._id, 'Cancelled')}>
                    <XCircle size={14} /> Cancel
                  </button>
                )}
              </div>
            </div>

            <div>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', textTransform: 'uppercase', marginBottom: '0.5rem' }}>Items List</p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {selectedOrder.orderItems?.map((item, idx) => (
                  <div key={idx} style={{ display: 'flex', gap: '0.75rem', alignItems: 'center', fontSize: '0.85rem' }}>
                    <img src={item.image} alt={item.name} style={{ width: '40px', height: '40px', objectFit: 'contain', border: '1px solid var(--border-color)', borderRadius: '4px' }} />
                    <div style={{ flex: 1 }}>
                      <p style={{ fontWeight: 600 }}>{item.name}</p>
                      <p style={{ color: 'var(--text-secondary)' }}>Qty: {item.qty} x ${item.price}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', textTransform: 'uppercase', marginBottom: '0.25rem' }}>Delivery Destination</p>
              <p style={{ fontSize: '0.85rem', lineHeight: 1.5 }}>
                {selectedOrder.shippingAddress?.address}, {selectedOrder.shippingAddress?.city}<br />
                {selectedOrder.shippingAddress?.postalCode}, {selectedOrder.shippingAddress?.country}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
