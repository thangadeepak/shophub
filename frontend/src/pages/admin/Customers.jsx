import React, { useEffect, useState, useContext } from 'react';
import { AppContext } from '../../context/AppContext';
import { UserMinus, UserCheck, ShoppingBag } from 'lucide-react';

export default function Customers() {
  const { getUsersAdmin, toggleBlockUserAdmin, fetchOrdersAdmin } = useContext(AppContext);
  const [customers, setCustomers] = useState([]);
  const [allOrders, setAllOrders] = useState([]);

  const loadData = async () => {
    const users = await getUsersAdmin();
    if (users) setCustomers(users);

    const orders = await fetchOrdersAdmin();
    if (orders) setAllOrders(orders);
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleToggleBlock = async (userId) => {
    const updated = await toggleBlockUserAdmin(userId);
    if (updated) {
      loadData();
    }
  };

  // Helper to calculate custom metrics per user
  const getUserMetrics = (userId) => {
    const userOrders = allOrders.filter(o => o.user?._id === userId);
    const totalSpend = userOrders.reduce((sum, o) => sum + o.totalPrice, 0);
    return {
      orderCount: userOrders.length,
      spend: totalSpend
    };
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <div>
        <h2 style={{ fontSize: '1.75rem', fontWeight: 700 }}>Customer Registry</h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Monitor registered accounts and user activity</p>
      </div>

      <div className="glass-card table-container" style={{ padding: '1rem' }}>
        <table className="cart-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Customer Details</th>
              <th>Orders Count</th>
              <th>Total Spending</th>
              <th>Status</th>
              <th style={{ width: '150px' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {customers.map(c => {
              const metrics = getUserMetrics(c._id);
              return (
                <tr key={c._id}>
                  <td style={{ fontFamily: 'monospace', fontSize: '0.85rem' }}>#{c._id.slice(-6)}</td>
                  <td>
                    <div>
                      <p style={{ fontWeight: 600 }}>{c.name}</p>
                      <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{c.email}</p>
                    </div>
                  </td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                      <ShoppingBag size={14} style={{ color: 'var(--text-secondary)' }} />
                      <span>{metrics.orderCount} orders</span>
                    </div>
                  </td>
                  <td style={{ fontWeight: 600 }}>${metrics.spend.toFixed(2)}</td>
                  <td>
                    <span className={`badge ${
                      c.isBlocked ? 'badge-danger' :
                      c.isVerified ? 'badge-success' : 'badge-warning'
                    }`}>
                      {c.isBlocked ? 'Blocked' : c.isVerified ? 'Active' : 'Unverified'}
                    </span>
                  </td>
                  <td>
                    {!c.isAdmin ? (
                      <button
                        className={`btn ${c.isBlocked ? 'btn-primary' : 'btn-danger'} btn-sm`}
                        style={{ display: 'inline-flex', gap: '0.25rem', width: '100%' }}
                        onClick={() => handleToggleBlock(c._id)}
                      >
                        {c.isBlocked ? (
                          <>
                            <UserCheck size={14} /> Unblock
                          </>
                        ) : (
                          <>
                            <UserMinus size={14} /> Block User
                          </>
                        )}
                      </button>
                    ) : (
                      <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', fontStyle: 'italic' }}>System Admin</span>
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
