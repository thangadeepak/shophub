import React, { useContext } from 'react';
import { AppContext } from '../context/AppContext';
import { Trash2, ArrowRight, ShoppingBag } from 'lucide-react';

export default function Cart({ onCheckout, onGoToShop }) {
  const { cart, removeFromCart, updateCartQty } = useContext(AppContext);

  const subtotal = cart.reduce((acc, item) => acc + item.price * item.qty, 0);

  if (cart.length === 0) {
    return (
      <div style={{ textAlign: 'center', padding: '5rem' }}>
        <ShoppingBag size={64} style={{ color: 'var(--text-muted)', marginBottom: '1.5rem' }} />
        <h2>Your Shopping Cart is Empty</h2>
        <p style={{ color: 'var(--text-secondary)', marginTop: '0.5rem', marginBottom: '2rem' }}>
          Explore our collection and add premium products to your cart.
        </p>
        <button className="btn btn-primary" onClick={onGoToShop}>
          Start Shopping
        </button>
      </div>
    );
  }

  return (
    <div>
      <h1 style={{ marginBottom: '2rem' }}>Shopping Cart</h1>

      <div className="checkout-grid">
        <div>
          <div className="glass-card table-container" style={{ padding: '1rem' }}>
            <table className="cart-table">
              <thead>
                <tr>
                  <th>Product</th>
                  <th>Price</th>
                  <th>Quantity</th>
                  <th>Subtotal</th>
                  <th style={{ width: '50px' }}></th>
                </tr>
              </thead>
              <tbody>
                {cart.map((item) => (
                  <tr key={item.product}>
                    <td>
                      <div className="cart-item-info">
                        <img src={item.image} alt={item.name} className="cart-item-img" />
                        <div>
                          <p style={{ fontWeight: 600 }}>{item.name}</p>
                        </div>
                      </div>
                    </td>
                    <td>${item.price.toFixed(2)}</td>
                    <td>
                      <select
                        className="cart-qty-select"
                        value={item.qty}
                        onChange={(e) => updateCartQty(item.product, Number(e.target.value))}
                      >
                        {[...Array(item.countInStock).keys()].map((x) => (
                          <option key={x + 1} value={x + 1}>
                            {x + 1}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td>${(item.price * item.qty).toFixed(2)}</td>
                    <td>
                      <button
                        className="btn btn-danger btn-sm"
                        style={{ padding: '0.4rem', borderRadius: '50%' }}
                        onClick={() => removeFromCart(item.product)}
                        title="Remove Item"
                      >
                        <Trash2 size={16} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div>
          <div className="glass-card cart-summary">
            <h3 style={{ marginBottom: '1.5rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.75rem' }}>
              Order Summary
            </h3>
            
            <div className="summary-row">
              <span style={{ color: 'var(--text-secondary)' }}>Items Count</span>
              <span>{cart.reduce((acc, item) => acc + item.qty, 0)}</span>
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
              className="btn btn-primary"
              style={{ width: '100%', marginTop: '1.5rem' }}
              onClick={onCheckout}
            >
              Proceed to Checkout <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
