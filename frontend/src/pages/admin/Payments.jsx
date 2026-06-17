import React, { useState } from 'react';
import { CreditCard, DollarSign, ArrowUpRight, CheckCircle2, AlertCircle, RefreshCw } from 'lucide-react';
import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip, Legend, BarChart, Bar, XAxis, YAxis, CartesianGrid } from 'recharts';

const gatewayShareData = [
  { name: 'Stripe', value: 45, color: '#6366f1' },
  { name: 'Razorpay', value: 25, color: '#0ea5e9' },
  { name: 'PayPal', value: 20, color: '#f59e0b' },
  { name: 'COD', value: 10, color: '#10b981' }
];

const transactionTrendData = [
  { date: '06-12', amount: 840 },
  { date: '06-13', amount: 1120 },
  { date: '06-14', amount: 960 },
  { date: '06-15', amount: 1450 },
  { date: '06-16', amount: 1890 }
];

export default function Payments() {
  const [transactions, setTransactions] = useState([
    { id: 'TXN-90218-STR', orderId: 'ORD-77123', gateway: 'Stripe', amount: 199.99, status: 'Paid', date: '2026-06-16' },
    { id: 'TXN-88123-RAZ', orderId: 'ORD-66182', gateway: 'Razorpay', amount: 129.99, status: 'Paid', date: '2026-06-15' },
    { id: 'TXN-71932-PAY', orderId: 'ORD-55112', gateway: 'PayPal', amount: 49.99, status: 'Refunded', date: '2026-06-14' },
    { id: 'TXN-12903-COD', orderId: 'ORD-44910', gateway: 'COD', amount: 89.99, status: 'Pending', date: '2026-06-14' }
  ]);

  const [activeRefundTxn, setActiveRefundTxn] = useState(null);

  const handleRefundAction = (id, newStatus) => {
    setTransactions(prev => prev.map(t => t.id === id ? { ...t, status: newStatus } : t));
    setActiveRefundTxn(null);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <div>
        <h2 style={{ fontSize: '1.75rem', fontWeight: 700 }}>Payment Audits & Settlements</h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Monitor transaction statuses, gateway breakdowns, and refunds</p>
      </div>

      {/* Payment Analytics Charts */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1.5rem' }}>
        {/* Gateway share */}
        <div className="glass-card" style={{ padding: '1.25rem' }}>
          <h3 style={{ fontSize: '1rem', fontWeight: 600, marginBottom: '1rem' }}>Gateway Distribution</h3>
          <div style={{ height: '180px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={gatewayShareData}
                  cx="50%"
                  cy="50%"
                  innerRadius={45}
                  outerRadius={65}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {gatewayShareData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ background: 'var(--bg-primary)', border: '1px solid var(--border-color)', borderRadius: '4px', fontSize: '11px', color: 'var(--text-primary)' }} />
                <Legend iconSize={8} wrapperStyle={{ fontSize: '10px', color: 'var(--text-primary)' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Transaction Trend */}
        <div className="glass-card" style={{ padding: '1.25rem' }}>
          <h3 style={{ fontSize: '1rem', fontWeight: 600, marginBottom: '1rem' }}>Transaction Volume ($)</h3>
          <div style={{ height: '180px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={transactionTrendData} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border-color)" />
                <XAxis dataKey="date" stroke="var(--text-secondary)" fontSize={10} tickLine={false} />
                <YAxis stroke="var(--text-secondary)" fontSize={10} tickLine={false} />
                <Tooltip contentStyle={{ background: 'var(--bg-primary)', border: '1px solid var(--border-color)', borderRadius: '4px', fontSize: '11px', color: 'var(--text-primary)' }} />
                <Bar dataKey="amount" fill="#6366f1" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: activeRefundTxn ? '1.5fr 1fr' : '1fr', gap: '1.5rem' }}>
        {/* Payments Table */}
        <div className="glass-card table-container" style={{ padding: '1rem' }}>
          <table className="cart-table">
            <thead>
              <tr>
                <th>Transaction ID</th>
                <th>Order ID</th>
                <th>Gateway</th>
                <th>Amount</th>
                <th>Status</th>
                <th>Date</th>
                <th style={{ width: '140px' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {transactions.map(t => (
                <tr key={t.id} style={{ background: activeRefundTxn?.id === t.id ? 'var(--bg-tertiary)' : '' }}>
                  <td style={{ fontFamily: 'monospace', fontWeight: 600 }}>{t.id}</td>
                  <td style={{ fontFamily: 'monospace' }}>{t.orderId}</td>
                  <td>
                    <span className="badge badge-info" style={{ borderRadius: '4px' }}>{t.gateway}</span>
                  </td>
                  <td style={{ fontWeight: 600 }}>${t.amount.toFixed(2)}</td>
                  <td>
                    <span className={`badge ${
                      t.status === 'Paid' ? 'badge-success' :
                      t.status === 'Refunded' ? 'badge-danger' :
                      t.status === 'Pending' ? 'badge-warning' : 'badge-danger'
                    }`}>
                      {t.status}
                    </span>
                  </td>
                  <td>{t.date}</td>
                  <td>
                    {t.status === 'Paid' ? (
                      <button className="btn btn-secondary btn-sm" style={{ display: 'inline-flex', gap: '0.25rem' }} onClick={() => setActiveRefundTxn(t)}>
                        <RefreshCw size={12} /> Trigger Refund
                      </button>
                    ) : (
                      <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', fontStyle: 'italic' }}>Settled</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Refund Management Panel */}
        {activeRefundTxn && (
          <div className="glass-card" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1.25rem', height: 'fit-content' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.75rem' }}>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 600 }}>Manage Refund</h3>
              <button style={{ background: 'transparent', border: 'none', cursor: 'pointer', fontSize: '1.25rem', color: 'var(--text-secondary)' }} onClick={() => setActiveRefundTxn(null)}>×</button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div>
                <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', textTransform: 'uppercase' }}>Transaction ID</p>
                <p style={{ fontFamily: 'monospace', fontWeight: 600 }}>{activeRefundTxn.id}</p>
              </div>
              <div>
                <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', textTransform: 'uppercase' }}>Amount to Refund</p>
                <p style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--danger)' }}>${activeRefundTxn.amount.toFixed(2)}</p>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <button className="btn btn-danger btn-sm" style={{ flex: 1 }} onClick={() => handleRefundAction(activeRefundTxn.id, 'Refunded')}>
                Approve Refund
              </button>
              <button className="btn btn-secondary btn-sm" style={{ flex: 1 }} onClick={() => setActiveRefundTxn(null)}>
                Reject Refund
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
