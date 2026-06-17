import React, { useState, useContext } from 'react';
import { AppContext } from '../context/AppContext';
import Dashboard from './vendor/Dashboard';
import Inventory from './admin/Inventory';
import Reviews from './admin/Reviews';

import {
  LayoutDashboard, FolderOpen, MessageSquare, LogOut, Package, Star
} from 'lucide-react';

export default function Vendor() {
  const { logout, setCurrentTab } = useContext(AppContext);
  const [activeTab, setActiveTab] = useState('dashboard');

  const renderActiveModule = () => {
    switch (activeTab) {
      case 'dashboard': return <Dashboard />;
      case 'inventory': return <Inventory />;
      case 'reviews': return <Reviews />;
      default: return <Dashboard />;
    }
  };

  const handleLogout = () => {
    logout();
    setCurrentTab('login');
  };

  return (
    <div className="vendor-layout-wrapper">
      
      {/* Mint themed Left Sidebar */}
      <aside className="vendor-sidebar">
        <div>
          <div className="vendor-sidebar-logo">
            <Package size={22} style={{ color: '#34d399' }} />
            <span>Vendor</span>Hub
          </div>
          
          <nav className="vendor-menu-list">
            <button 
              className={`vendor-menu-btn ${activeTab === 'dashboard' ? 'active' : ''}`}
              onClick={() => setActiveTab('dashboard')}
            >
              <LayoutDashboard size={18} />
              <span>Dashboard</span>
            </button>
            
            <button 
              className={`vendor-menu-btn ${activeTab === 'inventory' ? 'active' : ''}`}
              onClick={() => setActiveTab('inventory')}
            >
              <FolderOpen size={18} />
              <span>Inventory</span>
            </button>

            <button 
              className={`vendor-menu-btn ${activeTab === 'reviews' ? 'active' : ''}`}
              onClick={() => setActiveTab('reviews')}
            >
              <MessageSquare size={18} />
              <span>Reviews</span>
            </button>
          </nav>
        </div>

        <button className="vendor-logout-btn" onClick={handleLogout}>
          <LogOut size={16} />
          <span>Exit Portal</span>
        </button>
      </aside>

      {/* Main Content Area */}
      <main style={{ flexGrow: 1, minWidth: 0 }}>
        {renderActiveModule()}
      </main>

    </div>
  );
}
