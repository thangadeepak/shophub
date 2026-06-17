import React, { useState, useContext, useEffect } from 'react';
import { AppContext } from '../context/AppContext';

const GOOGLE_CLIENT_ID = import.meta.env.VITE_GOOGLE_CLIENT_ID || '1031067224574-g8glatdnlhfil94hemh2kurgdtj1k63p.apps.googleusercontent.com';

export default function Auth({ onAuthSuccess }) {
  const { login, loginWithGoogle, sendOTP, verifyOTP, register, user, loading } = useContext(AppContext);
  const [isLoginMode, setIsLoginMode] = useState(true);
  const [isOtpMode, setIsOtpMode] = useState(false);
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  // Redirect if already logged in
  useEffect(() => {
    if (user) {
      onAuthSuccess();
    }
  }, [user]);

  const handleGoogleLoginSuccess = async (response) => {
    const success = await loginWithGoogle(response.credential);
    if (success) {
      onAuthSuccess();
    }
  };

  useEffect(() => {
    const initGoogle = () => {
      if (window.google && window.google.accounts) {
        window.google.accounts.id.initialize({
          client_id: GOOGLE_CLIENT_ID,
          callback: handleGoogleLoginSuccess,
        });
        const btnContainer = document.getElementById('googleSignInButton');
        if (btnContainer) {
          window.google.accounts.id.renderButton(btnContainer, {
            theme: 'outline',
            size: 'large',
            width: btnContainer.offsetWidth || 340,
          });
        }
      }
    };

    if (window.google) {
      initGoogle();
    } else {
      const interval = setInterval(() => {
        if (window.google) {
          initGoogle();
          clearInterval(interval);
        }
      }, 500);
      return () => clearInterval(interval);
    }
  }, [isLoginMode]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email) return;

    if (isOtpMode) {
      if (!otp) return;
      const success = await verifyOTP(email, otp);
      if (success) {
        onAuthSuccess();
      }
    } else {
      if (isLoginMode) {
        if (!password) return;
        const res = await login(email, password);
        if (res.success) {
          onAuthSuccess();
        } else if (res.unverified) {
          setIsOtpMode(true);
          setOtpSent(true);
        }
      } else {
        if (!name || !password) return;
        const res = await register(name, email, password);
        if (res.success && res.otpSent) {
          setIsOtpMode(true);
          setOtpSent(true);
        }
      }
    }
  };

  return (
    <div className="glass-card auth-wrapper">
      <h2 className="auth-title">
        {isOtpMode
          ? 'Verify Your Email'
          : (isLoginMode ? 'Welcome Back' : 'Create Account')}
      </h2>
      <p className="auth-subtitle">
        {isOtpMode
          ? 'Enter the 6-digit verification code sent to your email'
          : (isLoginMode
              ? 'Enter your credentials to access your account'
              : 'Join ShopHub to start shopping and tracking orders')}
      </p>

      <form onSubmit={handleSubmit}>
        {!isOtpMode && !isLoginMode && (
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
            disabled={isOtpMode}
            required
          />
        </div>

        {isOtpMode && (
          <div className="form-group">
            <label className="form-label">Verification Code (OTP)</label>
            <input
              type="text"
              className="form-input"
              placeholder="123456"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              maxLength={6}
              pattern="\d{6}"
              required
            />
          </div>
        )}

        {!isOtpMode && (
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
        )}

        <button
          type="submit"
          className="btn btn-primary"
          style={{ width: '100%', marginTop: '1rem' }}
          disabled={loading}
        >
          {loading
            ? 'Processing...'
            : isOtpMode
            ? 'Verify & Complete'
            : (isLoginMode ? 'Sign In' : 'Create Account')}
        </button>
      </form>

      {!isOtpMode && (
        <>
          <div style={{ display: 'flex', alignItems: 'center', margin: '1.5rem 0' }}>
            <div style={{ flex: 1, height: '1px', background: 'var(--border-color, #e0e0e0)' }}></div>
            <span style={{ padding: '0 10px', color: 'var(--text-secondary)', fontSize: '0.85rem' }}>OR</span>
            <div style={{ flex: 1, height: '1px', background: 'var(--border-color, #e0e0e0)' }}></div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'center', width: '100%' }}>
            <div id="googleSignInButton" style={{ width: '100%', minHeight: '40px' }}></div>
          </div>
        </>
      )}

      <div style={{ marginTop: '1.5rem', textAlign: 'center', fontSize: '0.9rem' }}>
        <span style={{ color: 'var(--text-secondary)' }}>
          {isOtpMode ? "Need to start over? " : (isLoginMode ? "Don't have an account? " : 'Already have an account? ')}
        </span>
        <button
          className="btn btn-secondary btn-sm"
          style={{ border: 'none', background: 'transparent', color: 'var(--accent)', cursor: 'pointer', padding: 0, fontWeight: 600 }}
          onClick={() => {
            if (isOtpMode) {
              setIsOtpMode(false);
              setOtpSent(false);
              setOtp('');
            } else {
              setIsLoginMode(!isLoginMode);
            }
          }}
        >
          {isOtpMode ? 'Back to Login' : (isLoginMode ? 'Sign Up' : 'Sign In')}
        </button>
      </div>
    </div>
  );
}
