import React, { useContext } from 'react';
import { AppContext } from '../context/AppContext';
import { ShoppingCart, Heart, LogOut, User, LayoutDashboard, ShoppingBag } from 'lucide-react';

export default function Navbar({ currentTab, setCurrentTab }) {
  const { user, logout, cart, wishlist } = useContext(AppContext);

  const cartCount = cart.reduce((acc, item) => acc + item.qty, 0);

  return (
    <nav className="glass-nav">
      <div className="navbar">
        <a href="#" className="logo" onClick={(e) => { e.preventDefault(); setCurrentTab('home'); }}>
          Shop<span>Hub</span>
        </a>
        <ul className="nav-links">
          <li>
            <span
              className={`nav-link ${currentTab === 'home' ? 'active' : ''}`}
              onClick={() => setCurrentTab('home')}
            >
              <ShoppingBag size={18} /> Shop
            </span>
          </li>
          {user ? (
            <>
              <li>
                <span
                  className={`nav-link ${currentTab === 'wishlist' ? 'active' : ''}`}
                  onClick={() => setCurrentTab('wishlist')}
                >
                  <Heart size={18} /> Wishlist
                  {wishlist.length > 0 && (
                    <span className="cart-badge">{wishlist.length}</span>
                  )}
                </span>
              </li>
              <li>
                <span
                  className={`nav-link ${currentTab === 'cart' ? 'active' : ''}`}
                  onClick={() => setCurrentTab('cart')}
                >
                  <ShoppingCart size={18} /> Cart
                  {cartCount > 0 && (
                    <span className="cart-badge">{cartCount}</span>
                  )}
                </span>
              </li>
              <li>
                <span
                  className={`nav-link ${currentTab === 'orders' ? 'active' : ''}`}
                  onClick={() => setCurrentTab('orders')}
                >
                  Orders
                </span>
              </li>
              {user.isAdmin && (
                <li>
                  <span
                    className={`nav-link ${currentTab === 'admin' ? 'active' : ''}`}
                    onClick={() => setCurrentTab('admin')}
                  >
                    <LayoutDashboard size={18} /> Admin
                  </span>
                </li>
              )}
              {user.isVendor && (
                <li>
                  <span
                    className={`nav-link ${currentTab === 'vendor' ? 'active' : ''}`}
                    onClick={() => setCurrentTab('vendor')}
                  >
                    <ShoppingBag size={18} /> Vendor Panel
                  </span>
                </li>
              )}
              <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginLeft: '1rem' }}>
                <span style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                  <User size={16} /> {user.name}
                </span>
                <button
                  className="btn btn-secondary btn-sm"
                  onClick={() => { logout(); setCurrentTab('login'); }}
                  title="Logout"
                  style={{ padding: '0.25rem 0.5rem', display: 'flex', alignItems: 'center' }}
                >
                  <LogOut size={16} />
                </button>
              </li>
            </>
          ) : (
            <li>
              <span
                className={`nav-link ${currentTab === 'login' ? 'active' : ''}`}
                onClick={() => setCurrentTab('login')}
              >
                Login / Register
              </span>
            </li>
          )}
        </ul>
      </div>
    </nav>
  );
}
