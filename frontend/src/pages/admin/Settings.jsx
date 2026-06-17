import React, { useState } from 'react';
import { Save, HelpCircle } from 'lucide-react';

export default function Settings() {
  const [storeName, setStoreName] = useState('ShopHub Inc.');
  const [gstNumber, setGstNumber] = useState('29GGSSS1203D1Z4');
  const [phone, setPhone] = useState('+91 98765 43210');
  const [email, setEmail] = useState('thangadeepakdeepak05@gmail.com');
  const [address, setAddress] = useState('123 Premium Tech Park, Bangalore, India');

  const [razorpayKey, setRazorpayKey] = useState('rzp_test_1029302910');
  const [stripeKey, setStripeKey] = useState('pk_test_881923091290');

  const [smtpHost, setSmtpHost] = useState('smtp.gmail.com');
  const [smtpPort, setSmtpPort] = useState('465');

  const handleSaveSettings = (e) => {
    e.preventDefault();
    alert('Settings saved successfully!');
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <div>
        <h2 style={{ fontSize: '1.75rem', fontWeight: 700 }}>System Settings</h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Configure store metadata, payment gateway credentials, and SMTP mail servers</p>
      </div>

      <form onSubmit={handleSaveSettings} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        
        {/* Store Settings */}
        <div className="glass-card" style={{ padding: '1.5rem' }}>
          <h3 style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: '1.25rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem' }}>Store Configurations</h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1rem' }}>
            <div className="form-group">
              <label className="form-label">Store Name</label>
              <input type="text" className="form-input" value={storeName} onChange={e => setStoreName(e.target.value)} required />
            </div>
            <div className="form-group">
              <label className="form-label">GSTIN / Tax Number</label>
              <input type="text" className="form-input" value={gstNumber} onChange={e => setGstNumber(e.target.value)} />
            </div>
            <div className="form-group">
              <label className="form-label">Contact Phone</label>
              <input type="text" className="form-input" value={phone} onChange={e => setPhone(e.target.value)} />
            </div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '1rem', marginTop: '0.5rem' }}>
            <div className="form-group">
              <label className="form-label">Store Email</label>
              <input type="email" className="form-input" value={email} onChange={e => setEmail(e.target.value)} required />
            </div>
            <div className="form-group">
              <label className="form-label">Physical Address</label>
              <input type="text" className="form-input" value={address} onChange={e => setAddress(e.target.value)} />
            </div>
          </div>
        </div>

        {/* Payment Settings */}
        <div className="glass-card" style={{ padding: '1.5rem' }}>
          <h3 style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: '1.25rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem' }}>Gateway Credentials</h3>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div className="form-group">
              <label className="form-label">Razorpay Public API Key</label>
              <input type="text" className="form-input" placeholder="rzp_test_..." value={razorpayKey} onChange={e => setRazorpayKey(e.target.value)} />
            </div>
            <div className="form-group">
              <label className="form-label">Stripe Public API Key</label>
              <input type="text" className="form-input" placeholder="pk_test_..." value={stripeKey} onChange={e => setStripeKey(e.target.value)} />
            </div>
          </div>
        </div>

        {/* Email settings */}
        <div className="glass-card" style={{ padding: '1.5rem' }}>
          <h3 style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: '1.25rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem' }}>SMTP Mail Server</h3>
          <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '1rem' }}>
            <div className="form-group">
              <label className="form-label">SMTP SMTP Host URL</label>
              <input type="text" className="form-input" placeholder="smtp.gmail.com" value={smtpHost} onChange={e => setSmtpHost(e.target.value)} />
            </div>
            <div className="form-group">
              <label className="form-label">SMTP SMTP Port</label>
              <input type="text" className="form-input" placeholder="465" value={smtpPort} onChange={e => setSmtpPort(e.target.value)} />
            </div>
          </div>
        </div>

        <button type="submit" className="btn btn-primary" style={{ alignSelf: 'flex-end', display: 'inline-flex', gap: '0.5rem', width: '200px' }}>
          <Save size={18} /> Save Configurations
        </button>
      </form>
    </div>
  );
}
