import React, { useState, useContext } from 'react';
import { AppProvider, AppContext } from './context/AppContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import ProductDetail from './pages/ProductDetail';
import Auth from './pages/Auth';
import Cart from './pages/Cart';
import Wishlist from './pages/Wishlist';
import Checkout from './pages/Checkout';
import Orders from './pages/Orders';
import Admin from './pages/Admin';
import Vendor from './pages/Vendor';


function AppContent() {
  const [selectedProductId, setSelectedProductId] = useState(null);
  const { toast, currentTab, setCurrentTab } = useContext(AppContext);

  const renderContent = () => {
    switch (currentTab) {
      case 'home':
        return (
          <Home
            onSelectProduct={(id) => {
              setSelectedProductId(id);
              setCurrentTab('product-detail');
            }}
          />
        );
      case 'product-detail':
        return (
          <ProductDetail
            productId={selectedProductId}
            onBack={() => setCurrentTab('home')}
          />
        );
      case 'login':
        return <Auth onAuthSuccess={() => setCurrentTab('home')} />;
      case 'cart':
        return (
          <Cart
            onCheckout={() => setCurrentTab('checkout')}
            onGoToShop={() => setCurrentTab('home')}
          />
        );
      case 'wishlist':
        return (
          <Wishlist
            onSelectProduct={(id) => {
              setSelectedProductId(id);
              setCurrentTab('product-detail');
            }}
            onGoToShop={() => setCurrentTab('home')}
          />
        );
      case 'checkout':
        return (
          <Checkout
            onOrderSuccess={() => setCurrentTab('orders')}
            onBackToCart={() => setCurrentTab('cart')}
          />
        );
      case 'orders':
        return <Orders />;
      case 'admin':
        return <Admin />;
      case 'vendor':
        return <Vendor />;
      default:
        return <Home onSelectProduct={(id) => { setSelectedProductId(id); setCurrentTab('product-detail'); }} />;
    }
  };

  return (
    <div className="app-container">
      {currentTab !== 'admin' && currentTab !== 'vendor' && <Navbar currentTab={currentTab} setCurrentTab={setCurrentTab} />}
      
      <main style={(currentTab === 'admin' || currentTab === 'vendor') ? { padding: 0, margin: 0, minHeight: '100vh', maxWidth: 'none', background: currentTab === 'vendor' ? '#f0fdf4' : '#f3f4f6' } : {}}>
        {renderContent()}
      </main>

      {currentTab !== 'admin' && currentTab !== 'vendor' && <Footer />}
      
      {toast && (
        <div className="toast-container">
          <div className={`toast ${toast.type}`}>
            <span>{toast.message}</span>
          </div>
        </div>
      )}
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
