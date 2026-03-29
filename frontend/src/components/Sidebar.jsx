import React from 'react';
import { Home, Sliders, BarChart2, Bell } from 'lucide-react';

export const Sidebar = ({ activeTab, setActiveTab }) => {
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Home },
    { id: 'controls', label: 'Control Panel', icon: Sliders },
    { id: 'analytics', label: 'Analytics Insights', icon: BarChart2 },
    { id: 'alerts', label: 'System Alerts', icon: Bell }
  ];

  return (
    <aside className="sidebar">
      <div style={{ padding: '1rem 0 2rem 0' }}>
        <h2 className="text-gradient" style={{ fontSize: '1.5rem', marginBottom: '0.25rem' }}>
          Smart Farm AI
        </h2>
        <p className="subtitle" style={{ fontSize: '0.8rem' }}>Control Center v2.0</p>
      </div>

      <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem', flex: 1 }}>
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <div 
              key={item.id}
              className={`nav-item ${activeTab === item.id ? 'active' : ''}`}
              onClick={() => setActiveTab(item.id)}
            >
              <Icon size={20} />
              <span>{item.label}</span>
            </div>
          );
        })}
      </nav>

      <div style={{ marginTop: 'auto', padding: '1rem', background: 'rgba(255,255,255,0.05)', borderRadius: '12px', fontSize: '0.85rem' }}>
        <p style={{ color: 'var(--text-muted)' }}>Status: <span style={{ color: 'var(--accent-green)' }}>Online</span></p>
        <p style={{ color: 'var(--text-muted)', marginTop: '4px' }}>Sensors: Active</p>
      </div>
    </aside>
  );
};
