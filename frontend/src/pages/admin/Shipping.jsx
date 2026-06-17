import React, { useState } from 'react';
import { Truck, Edit3, CheckCircle, Clock } from 'lucide-react';

export default function Shipping() {
  const [shipments, setShipments] = useState([
    { tracking: 'TRK-DHL-198273', courier: 'DHL Express', shipDate: '2026-06-16', deliveryDate: '2026-06-18', status: 'In Transit' },
    { tracking: 'TRK-FED-287129', courier: 'FedEx', shipDate: '2026-06-15', deliveryDate: '2026-06-17', status: 'Delivered' },
    { tracking: 'TRK-UPS-198274', courier: 'UPS', shipDate: '2026-06-17', deliveryDate: '2026-06-20', status: 'Packed' }
  ]);

  const [editingTracking, setEditingTracking] = useState(null);
  const [tempStatus, setTempStatus] = useState('');

  const handleUpdateStatus = (tracking) => {
    setShipments(prev => prev.map(s => s.tracking === tracking ? { ...s, status: tempStatus } : s));
    setEditingTracking(null);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <div>
        <h2 style={{ fontSize: '1.75rem', fontWeight: 700 }}>Shipping & Consignments</h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Track couriers, assign tracking numbers, and update shipment states</p>
      </div>

      <div className="glass-card table-container" style={{ padding: '1rem' }}>
        <table className="cart-table">
          <thead>
            <tr>
              <th>Tracking Number</th>
              <th>Courier Partner</th>
              <th>Shipping Date</th>
              <th>Estimated Delivery</th>
              <th>Status</th>
              <th style={{ width: '180px' }}>Adjust Status</th>
            </tr>
          </thead>
          <tbody>
            {shipments.map(s => (
              <tr key={s.tracking}>
                <td style={{ fontFamily: 'monospace', fontWeight: 600 }}>{s.tracking}</td>
                <td>{s.courier}</td>
                <td>{s.shipDate}</td>
                <td>{s.deliveryDate}</td>
                <td>
                  <span className={`badge ${
                    s.status === 'Delivered' ? 'badge-success' :
                    s.status === 'In Transit' ? 'badge-info' : 'badge-warning'
                  }`}>
                    {s.status}
                  </span>
                </td>
                <td>
                  {editingTracking === s.tracking ? (
                    <div style={{ display: 'flex', gap: '0.25rem' }}>
                      <select className="form-input" style={{ padding: '0.3rem', width: '120px' }} value={tempStatus} onChange={e => setTempStatus(e.target.value)}>
                        <option value="Packed">Packed</option>
                        <option value="In Transit">In Transit</option>
                        <option value="Delivered">Delivered</option>
                      </select>
                      <button className="btn btn-primary btn-sm" style={{ padding: '0.4rem' }} onClick={() => handleUpdateStatus(s.tracking)}>
                        Save
                      </button>
                    </div>
                  ) : (
                    <button className="btn btn-secondary btn-sm" style={{ display: 'inline-flex', gap: '0.25rem' }} onClick={() => {
                      setEditingTracking(s.tracking);
                      setTempStatus(s.status);
                    }}>
                      <Edit3 size={12} /> Update Status
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
