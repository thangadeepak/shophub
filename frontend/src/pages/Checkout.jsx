import React, { useState, useContext } from 'react';
import { AppContext } from '../context/AppContext';
import { CreditCard, Truck, AlertCircle } from 'lucide-react';

export default function Checkout({ onOrderSuccess, onBackToCart }) {
  const { cart, placeOrder, loading } = useContext(AppContext);
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [country, setCountry] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('Cash on Delivery');

  const subtotal = cart.reduce((acc, item) => acc + item.price * item.qty, 0);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!address || !city || !postalCode || !country) return;

    const shippingAddress = { address, city, postalCode, country };
    const order = await placeOrder(shippingAddress, paymentMethod);
    if (order) {
      onOrderSuccess();
    }
  };

  if (cart.length === 0) {
    return (
      <div style={{ textAlign: 'center', padding: '5rem' }}>
        <AlertCircle size={64} style={{ color: 'var(--danger)', marginBottom: '1.5rem' }} />
        <h2>Your Cart is Empty</h2>
        <p style={{ color: 'var(--text-secondary)', marginTop: '0.5rem' }}>
          Add items to your cart before proceeding to checkout.
        </p>
      </div>
    );
  }

  return (
    <div>
      <h1 style={{ marginBottom: '2rem' }}>Checkout</h1>

      <form onSubmit={handleSubmit} className="checkout-grid">
        <div className="glass-card" style={{ padding: '2rem' }}>
          <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem' }}>
            <Truck size={20} style={{ color: 'var(--accent)' }} /> Shipping Information
          </h3>

          <div className="form-group">
            <label className="form-label">Street Address</label>
            <input
              type="text"
              className="form-input"
              placeholder="123 Main St"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              required
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div className="form-group">
              <label className="form-label">City</label>
              <input
                type="text"
                className="form-input"
                placeholder="San Francisco"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                required
              />
            </div>
            <div className="form-group">
              <label className="form-label">Postal Code</label>
              <input
                type="text"
                className="form-input"
                placeholder="94103"
                value={postalCode}
                onChange={(e) => setPostalCode(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Country</label>
            <input
              type="text"
              className="form-input"
              placeholder="United States"
              value={country}
              onChange={(e) => setCountry(e.target.value)}
              required
            />
          </div>

          <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '2.5rem', marginBottom: '1.5rem' }}>
            <CreditCard size={20} style={{ color: 'var(--accent)' }} /> Payment Method
          </h3>

          <div className="form-group">
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <label className="glass-card" style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '1rem', cursor: 'pointer', border: paymentMethod === 'Cash on Delivery' ? '1px solid var(--accent)' : '1px solid var(--border-color)' }}>
                <input
                  type="radio"
                  name="payment"
                  checked={paymentMethod === 'Cash on Delivery'}
                  onChange={() => setPaymentMethod('Cash on Delivery')}
                  style={{ accentColor: 'var(--accent)' }}
                />
                <div>
                  <p style={{ fontWeight: 600 }}>Cash on Delivery</p>
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Pay cash when package arrives at your door.</p>
                </div>
              </label>
              <label className="glass-card" style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '1rem', cursor: 'pointer', border: paymentMethod === 'PayPal' ? '1px solid var(--accent)' : '1px solid var(--border-color)' }}>
                <input
                  type="radio"
                  name="payment"
                  checked={paymentMethod === 'PayPal'}
                  onChange={() => setPaymentMethod('PayPal')}
                  style={{ accentColor: 'var(--accent)' }}
                />
                <div>
                  <p style={{ fontWeight: 600 }}>PayPal</p>
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Redirect to pay with PayPal securely.</p>
                </div>
              </label>
            </div>
          </div>
        </div>

        <div>
          <div className="glass-card cart-summary">
            <h3 style={{ marginBottom: '1.5rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.75rem' }}>
              Items Summary
            </h3>

            <div style={{ maxHeight: '200px', overflowY: 'auto', marginBottom: '1.5rem' }}>
              {cart.map((item) => (
                <div key={item.product} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem', gap: '1rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <img src={item.image} alt={item.name} style={{ width: '40px', height: '40px', objectFit: 'cover', borderRadius: '4px' }} />
                    <span style={{ fontSize: '0.9rem', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', maxWidth: '140px' }} title={item.name}>
                      {item.name}
                    </span>
                  </div>
                  <span style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                    {item.qty} x ${item.price.toFixed(2)}
                  </span>
                </div>
              ))}
            </div>

            <div className="summary-row">
              <span style={{ color: 'var(--text-secondary)' }}>Items Subtotal</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            
            <div className="summary-row">
              <span style={{ color: 'var(--text-secondary)' }}>Shipping</span>
              <span style={{ color: 'var(--success)', fontWeight: 600 }}>Free</span>
            </div>

            <div className="summary-row summary-total">
              <span>Total Price</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>

            <button
              type="submit"
              className="btn btn-primary"
              style={{ width: '100%', marginTop: '1.5rem' }}
              disabled={loading}
            >
              {loading ? 'Placing Order...' : 'Place Order'}
            </button>
            <button
              type="button"
              className="btn btn-secondary"
              style={{ width: '100%', marginTop: '0.75rem' }}
              onClick={onBackToCart}
            >
              Back to Cart
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
