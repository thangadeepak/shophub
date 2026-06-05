import React, { useState, useContext, useEffect } from 'react';
import { AppContext } from '../context/AppContext';

export default function Auth({ onAuthSuccess }) {
  const { login, register, user, loading } = useContext(AppContext);
  const [isLoginMode, setIsLoginMode] = useState(true);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  // Redirect if already logged in
  useEffect(() => {
    if (user) {
      onAuthSuccess();
    }
  }, [user]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !password) return;

    let success = false;
    if (isLoginMode) {
      success = await login(email, password);
    } else {
      if (!name) return;
      success = await register(name, email, password);
    }

    if (success) {
      onAuthSuccess();
    }
  };

  return (
    <div className="glass-card auth-wrapper">
      <h2 className="auth-title">{isLoginMode ? 'Welcome Back' : 'Create Account'}</h2>
      <p className="auth-subtitle">
        {isLoginMode
          ? 'Enter your credentials to access your account'
          : 'Join ShopHub to start shopping and tracking orders'}
      </p>

      <form onSubmit={handleSubmit}>
        {!isLoginMode && (
          <div className="form-group">
            <label className="form-label">Name</label>
            <input
              type="text"
              className="form-input"
              placeholder="Your full name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>
        )}

        <div className="form-group">
          <label className="form-label">Email Address</label>
          <input
            type="email"
            className="form-input"
            placeholder="name@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label className="form-label">Password</label>
          <input
            type="password"
            className="form-input"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        <button
          type="submit"
          className="btn btn-primary"
          style={{ width: '100%', marginTop: '1rem' }}
          disabled={loading}
        >
          {loading
            ? 'Processing...'
            : isLoginMode
            ? 'Sign In'
            : 'Create Account'}
        </button>
      </form>

      <div style={{ marginTop: '1.5rem', textAlign: 'center', fontSize: '0.9rem' }}>
        <span style={{ color: 'var(--text-secondary)' }}>
          {isLoginMode ? "Don't have an account? " : 'Already have an account? '}
        </span>
        <button
          className="btn btn-secondary btn-sm"
          style={{ border: 'none', background: 'transparent', color: 'var(--accent)', cursor: 'pointer', padding: 0, fontWeight: 600 }}
          onClick={() => setIsLoginMode(!isLoginMode)}
        >
          {isLoginMode ? 'Sign Up' : 'Sign In'}
        </button>
      </div>
    </div>
  );
}
