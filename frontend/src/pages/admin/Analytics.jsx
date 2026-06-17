import React from 'react';
import { DollarSign, Percent, TrendingUp, ShoppingBag } from 'lucide-react';
import { ResponsiveContainer, AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';

const orderGrowthData = [
  { label: 'Wk 1', orders: 30 },
  { label: 'Wk 2', orders: 45 },
  { label: 'Wk 3', orders: 70 },
  { label: 'Wk 4', orders: 100 },
  { label: 'Wk 5', orders: 130 }
];

const customerGrowthData = [
  { label: 'Q1', customers: 50 },
  { label: 'Q2', customers: 80 },
  { label: 'Q3', customers: 120 },
  { label: 'Q4', customers: 160 }
];

export default function Analytics() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      <div>
        <h2 style={{ fontSize: '1.75rem', fontWeight: 700 }}>Analytics & Reports</h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Review store KPIs, performance trends, and conversion growth</p>
      </div>

      {/* KPI Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.25rem' }}>
        <div className="glass-card stat-card" style={{ padding: '1.25rem', borderLeft: '4px solid #2874f0' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', textTransform: 'uppercase' }}>Store Revenue</span>
            <DollarSign size={18} style={{ color: '#2874f0' }} />
          </div>
          <h3 style={{ fontSize: '1.75rem', fontWeight: 700, margin: '0.5rem 0' }}>$14,902.50</h3>
          <span style={{ fontSize: '0.75rem', color: 'var(--success)' }}>↑ 12.5% from last month</span>
        </div>

        <div className="glass-card stat-card" style={{ padding: '1.25rem', borderLeft: '4px solid #388e3c' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', textTransform: 'uppercase' }}>Estimated Profit</span>
            <TrendingUp size={18} style={{ color: '#388e3c' }} />
          </div>
          <h3 style={{ fontSize: '1.75rem', fontWeight: 700, margin: '0.5rem 0' }}>$4,120.00</h3>
          <span style={{ fontSize: '0.75rem', color: 'var(--success)' }}>↑ 8.2% from last month</span>
        </div>

        <div className="glass-card stat-card" style={{ padding: '1.25rem', borderLeft: '4px solid #ff9f00' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', textTransform: 'uppercase' }}>Conversion Rate</span>
            <Percent size={18} style={{ color: '#ff9f00' }} />
          </div>
          <h3 style={{ fontSize: '1.75rem', fontWeight: 700, margin: '0.5rem 0' }}>3.24%</h3>
          <span style={{ fontSize: '0.75rem', color: 'var(--success)' }}>↑ 0.4% this week</span>
        </div>

        <div className="glass-card stat-card" style={{ padding: '1.25rem', borderLeft: '4px solid #008cff' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', textTransform: 'uppercase' }}>Average Order Value</span>
            <ShoppingBag size={18} style={{ color: '#008cff' }} />
          </div>
          <h3 style={{ fontSize: '1.75rem', fontWeight: 700, margin: '0.5rem 0' }}>$84.50</h3>
          <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Steady performance</span>
        </div>
      </div>

      {/* Visual Analytics Sections */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '1.5rem' }}>
        
        {/* Order Growth Trends */}
        <div className="glass-card" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <h3 style={{ fontSize: '1rem', fontWeight: 600 }}>Order Growth Trends</h3>
          <div style={{ height: '180px', paddingTop: '1rem' }}>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={orderGrowthData} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorOrdersGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#388e3c" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#388e3c" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border-color)" />
                <XAxis dataKey="label" stroke="var(--text-secondary)" fontSize={10} tickLine={false} />
                <YAxis stroke="var(--text-secondary)" fontSize={10} tickLine={false} />
                <Tooltip contentStyle={{ background: 'var(--bg-primary)', border: '1px solid var(--border-color)', borderRadius: '4px', fontSize: '11px', color: 'var(--text-primary)' }} />
                <Area type="monotone" dataKey="orders" stroke="#388e3c" fillOpacity={1} fill="url(#colorOrdersGrad)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Customer Growth Log */}
        <div className="glass-card" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <h3 style={{ fontSize: '1rem', fontWeight: 600 }}>Customer Growth Log</h3>
          <div style={{ height: '180px', paddingTop: '1rem' }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={customerGrowthData} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border-color)" />
                <XAxis dataKey="label" stroke="var(--text-secondary)" fontSize={10} tickLine={false} />
                <YAxis stroke="var(--text-secondary)" fontSize={10} tickLine={false} />
                <Tooltip contentStyle={{ background: 'var(--bg-primary)', border: '1px solid var(--border-color)', borderRadius: '4px', fontSize: '11px', color: 'var(--text-primary)' }} />
                <Bar dataKey="customers" fill="#008cff" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>
    </div>
  );
}
