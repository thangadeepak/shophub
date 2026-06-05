import React from 'react';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <p>&copy; {new Date().getFullYear()} ShopHub. All rights reserved.</p>
        <p style={{ fontSize: '0.8rem', marginTop: '0.5rem', color: 'var(--text-muted)' }}>
          A premium full-stack shopping application built with React, Express, and MongoDB.
        </p>
      </div>
    </footer>
  );
}
