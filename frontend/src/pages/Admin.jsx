import React, { useState, useContext } from 'react';
import { AppContext } from '../context/AppContext';
import Dashboard from './admin/Dashboard';
import Products from './admin/Products';
import Categories from './admin/Categories';
import Orders from './admin/Orders';
import Customers from './admin/Customers';
import Inventory from './admin/Inventory';
import Coupons from './admin/Coupons';
import Reviews from './admin/Reviews';
import Payments from './admin/Payments';
import Shipping from './admin/Shipping';
import Analytics from './admin/Analytics';
import Banners from './admin/Banners';
import Settings from './admin/Settings';

import {
  LayoutDashboard, User, FolderOpen, Bell, MessageSquare, HelpCircle, 
  Settings as SettingsIcon, LogOut
} from 'lucide-react';

export default function Admin() {
  const { logout, setCurrentTab } = useContext(AppContext);
  const [activeTab, setActiveTab] = useState('dashboard');

  const renderActiveModule = () => {
    switch (activeTab) {
      case 'dashboard': return <Dashboard />;
      case 'profile': return <div className="dashboard-root"><div className="blue-white-card"><h3>Admin Profile</h3><p>Manage your account credentials and personal preferences.</p></div></div>;
      case 'folders': return <Inventory />;
      case 'notifications': return <Reviews />;
      case 'messages': return <Coupons />;
      case 'help': return <div className="dashboard-root"><div className="blue-white-card"><h3>Help Center</h3><p>Consult developer documentation or request API support logs.</p></div></div>;
      case 'settings': return <Settings />;
      default: return <Dashboard />;
    }
  };

  const handleLogout = () => {
    logout();
    setCurrentTab('login');
  };

  return (
    <div className="admin-layout-wrapper">
      
      {/* Dark Sidebar Panel from Mockup */}
      <aside className="gostyle-sidebar">
        <div>
          <div className="sidebar-logo">LOGO</div>
          
          <nav className="sidebar-menu-list">
            <button 
              className={`sidebar-menu-btn ${activeTab === 'dashboard' ? 'active' : ''}`}
              onClick={() => setActiveTab('dashboard')}
            >
              <LayoutDashboard size={18} />
              <span>Dashboard</span>
            </button>
            
            <button 
              className={`sidebar-menu-btn ${activeTab === 'profile' ? 'active' : ''}`}
              onClick={() => setActiveTab('profile')}
            >
              <User size={18} />
              <span>Profile</span>
            </button>

            <button 
              className={`sidebar-menu-btn ${activeTab === 'folders' ? 'active' : ''}`}
              onClick={() => setActiveTab('folders')}
            >
              <FolderOpen size={18} />
              <span>Folders</span>
            </button>

            <button 
              className={`sidebar-menu-btn ${activeTab === 'notifications' ? 'active' : ''}`}
              onClick={() => setActiveTab('notifications')}
            >
              <Bell size={18} />
              <span>Notification</span>
            </button>

            <button 
              className={`sidebar-menu-btn ${activeTab === 'messages' ? 'active' : ''}`}
              onClick={() => setActiveTab('messages')}
            >
              <MessageSquare size={18} />
              <span>Messages</span>
            </button>

            <button 
              className={`sidebar-menu-btn ${activeTab === 'help' ? 'active' : ''}`}
              onClick={() => setActiveTab('help')}
            >
              <HelpCircle size={18} />
              <span>Help Center</span>
            </button>

            <button 
              className={`sidebar-menu-btn ${activeTab === 'settings' ? 'active' : ''}`}
              onClick={() => setActiveTab('settings')}
            >
              <SettingsIcon size={18} />
              <span>Setting</span>
            </button>
          </nav>
        </div>

        <button className="sidebar-logout-btn" onClick={handleLogout}>
          <LogOut size={16} />
          <span>LOGOUT</span>
        </button>
      </aside>

      {/* Main Admin Display panel */}
      <main style={{ flexGrow: 1, minWidth: 0 }}>
        {renderActiveModule()}
      </main>

    </div>
  );
}
