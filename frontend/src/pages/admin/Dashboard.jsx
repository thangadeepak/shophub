import React, { useEffect, useState, useContext } from 'react';
import { AppContext } from '../../context/AppContext';
import { 
  Search, Mail, Home, ChevronDown, User, ShoppingBag, DollarSign, 
  ChevronLeft, ChevronRight, Activity, Globe, Compass, Grid
} from 'lucide-react';
import { 
  ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, PieChart, Pie, Cell 
} from 'recharts';
import './Dashboard.css';

// Monthly sales statistic data from the mockup (Jan - Sep)
const salesStatisticData = [
  { month: 'Jan', sale: 30 },
  { month: 'Feb', sale: 48 },
  { month: 'Mar', sale: 38 },
  { month: 'Apr', sale: 44 },
  { month: 'May', sale: 36 },
  { month: 'Jun', sale: 52 },
  { month: 'Jul', sale: 84 }, // peak value shown in mockup
  { month: 'Aug', sale: 46 },
  { month: 'Sep', sale: 32 }
];

// Top Product Sale donut breakdown
const topProductData = [
  { name: 'Vector', value: 55, color: '#0040f2' },
  { name: 'Template', value: 30, color: '#1f2937' },
  { name: 'Presentation', value: 15, color: '#d1d5db' }
];

// Traffic sources from the mockup
const trafficSources = [
  { source: 'example.com', percentage: 45, color: '#0040f2' },
  { source: 'example.com', percentage: 25, color: '#1f2937' },
  { source: 'example.com', percentage: 40, color: '#9ca3af' }
];

export default function Dashboard() {
  const { fetchDashboardStats, fetchOrdersAdmin, getUsersAdmin, products, fetchProducts } = useContext(AppContext);
  
  // Real stats integration with fallbacks matching mockup
  const [stats, setStats] = useState({
    totalRevenue: 6159,
    totalOrders: 3159,
    totalUsers: 36159
  });

  useEffect(() => {
    const loadData = async () => {
      const dashboardStats = await fetchDashboardStats();
      if (dashboardStats) {
        setStats({
          totalRevenue: dashboardStats.totalRevenue || 6159,
          totalOrders: dashboardStats.totalOrders || 3159,
          totalUsers: dashboardStats.totalUsers || 36159
        });
      }
      await fetchProducts();
    };
    loadData();
  }, []);

  return (
    <div className="dashboard-root">
      
      {/* VIBRANT BLUE TOP HEADER BAR */}
      <div className="blue-header-bar">
        <div className="blue-header-left">
          <div className="blue-search-container">
            <Search className="blue-search-icon" size={16} />
            <input className="blue-search-input" placeholder="Search" type="text" />
          </div>
        </div>

        <div className="blue-header-right">
          <div className="header-icons-row">
            <button className="header-icon-link">
              <Activity size={18} />
            </button>
            <button className="header-icon-link">
              <Mail size={18} />
            </button>
            <button className="header-icon-link">
              <Home size={18} />
            </button>
          </div>

          <div className="header-divider" />

          <div className="blue-profile">
            <span className="blue-profile-name">Robert William</span>
            <ChevronDown size={14} />
            <img className="blue-profile-avatar" src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=100" alt="Avatar" />
          </div>
        </div>
      </div>

      {/* DASHBOARD CONTENT GRID */}
      <div className="blue-main-grid">
        
        {/* LEFT PANEL */}
        <div className="blue-left-pane">
          
          {/* KPI Row (Customer, Orders, Earning) */}
          <div className="blue-kpi-row">
            
            {/* Customer KPI */}
            <div className="blue-kpi-card">
              <div className="kpi-circle-icon">
                <User size={18} />
              </div>
              <div className="kpi-info">
                <span className="kpi-info-label">Customer</span>
                <span className="kpi-info-val">{stats.totalUsers.toLocaleString()}</span>
                <span className="kpi-subtext">Since Last Month</span>
              </div>
            </div>

            {/* Orders KPI */}
            <div className="blue-kpi-card">
              <div className="kpi-circle-icon">
                <ShoppingBag size={18} />
              </div>
              <div className="kpi-info">
                <span className="kpi-info-label">Orders</span>
                <span className="kpi-info-val">{stats.totalOrders.toLocaleString()}</span>
                <span className="kpi-subtext">Since Last Month</span>
              </div>
            </div>

            {/* Earning KPI (Solid Blue) */}
            <div className="blue-kpi-card solid-blue">
              <div className="kpi-circle-icon">
                <DollarSign size={18} />
              </div>
              <div className="kpi-info">
                <span className="kpi-info-label">Earning</span>
                <span className="kpi-info-val">${stats.totalRevenue.toLocaleString()}</span>
                <span className="kpi-subtext">Since Last Month</span>
              </div>
            </div>

          </div>

          {/* Large AreaChart Sales Statistic */}
          <div className="blue-white-card">
            <div style={{ height: '220px', width: '100%' }}>
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={salesStatisticData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="blueStatsGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#0040f2" stopOpacity={0.4}/>
                      <stop offset="95%" stopColor="#0040f2" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(0,0,0,0.05)" />
                  <XAxis dataKey="month" stroke="#9ca3af" fontSize={10} tickLine={false} />
                  <YAxis stroke="#9ca3af" fontSize={10} tickLine={false} />
                  <Tooltip />
                  <Area type="monotone" dataKey="sale" stroke="#0040f2" fillOpacity={1} fill="url(#blueStatsGrad)" strokeWidth={3} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* June 2026 Calendar Widget */}
          <div className="calendar-widget">
            <div className="calendar-header">
              <span className="calendar-title">June 2026</span>
              <div>
                <button className="calendar-nav-btn"><ChevronLeft size={16} /></button>
                <button className="calendar-nav-btn"><ChevronRight size={16} /></button>
              </div>
            </div>

            <div className="calendar-slider">
              <div className="calendar-days-row">
                <div className="calendar-day-item">
                  <span className="day-name">Mon</span>
                  <span className="day-number">15</span>
                </div>
                <div className="calendar-day-item">
                  <span className="day-name">Tue</span>
                  <span className="day-number">16</span>
                </div>
                <div className="calendar-day-item active">
                  <span className="day-name">Wed</span>
                  <span className="day-number">17</span>
                </div>
                <div className="calendar-day-item">
                  <span className="day-name">Thu</span>
                  <span className="day-number">18</span>
                </div>
                <div className="calendar-day-item">
                  <span className="day-name">Fri</span>
                  <span className="day-number">19</span>
                </div>
                <div className="calendar-day-item">
                  <span className="day-name">Sat</span>
                  <span className="day-number">20</span>
                </div>
                <div className="calendar-day-item">
                  <span className="day-name">Sun</span>
                  <span className="day-number">21</span>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* RIGHT PANEL */}
        <div className="blue-right-pane">
          
          {/* Top Product Sale Donut chart */}
          <div className="blue-white-card">
            <h3 className="card-header-label">Top Product Sale</h3>
            
            <div style={{ height: '140px', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={topProductData}
                    cx="50%"
                    cy="50%"
                    innerRadius={45}
                    outerRadius={58}
                    paddingAngle={3}
                    dataKey="value"
                  >
                    {topProductData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
              <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', textAlign: 'center' }}>
                <p style={{ fontSize: '0.65rem', color: '#9ca3af', margin: 0, fontWeight: 500 }}>Total Sale</p>
                <p style={{ fontSize: '1.15rem', color: '#111827', margin: 0, fontWeight: 800 }}>95K</p>
              </div>
            </div>

            <div className="donut-legend-list">
              {topProductData.map((item, idx) => (
                <div key={idx} className="donut-legend-item">
                  <div className="legend-name-block">
                    <div className="legend-color-dot" style={{ backgroundColor: item.color }} />
                    <span style={{ color: '#6b7280' }}>{item.name}</span>
                  </div>
                  <span style={{ color: '#1f2937', fontWeight: 600 }}>{item.value}%</span>
                </div>
              ))}
            </div>
          </div>

          {/* Traffic Source progress list */}
          <div className="blue-white-card">
            <h3 className="card-header-label">Traffic Source</h3>
            
            <div className="traffic-list">
              {trafficSources.map((source, idx) => (
                <div key={idx} className="traffic-item">
                  <div className="traffic-labels">
                    <span style={{ color: '#6b7280' }}>{source.source}</span>
                    <span style={{ color: '#1f2937' }}>{source.percentage}%</span>
                  </div>
                  <div className="traffic-bar-bg">
                    <div className="traffic-bar-fill" style={{ width: `${source.percentage}%`, backgroundColor: source.color }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
