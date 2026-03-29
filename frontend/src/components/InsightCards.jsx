import React from 'react';
import { Target, Leaf, Save, Droplets } from 'lucide-react';

export const InsightCards = ({ insights }) => {
  if (!insights) return null;

  return (
    <>
      <div className="glass-pane col-span-4" style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem' }}>
          <Save size={20} color="var(--accent-green)" />
          <h3 style={{ margin: 0, color: 'var(--text-muted)' }}>Water Saved</h3>
        </div>
        <div style={{ fontSize: '2rem', fontWeight: 700, color: 'white' }}>
          {insights.waterSaved} <span style={{ fontSize: '1rem', color: 'var(--text-muted)', fontWeight: 400 }}>Liters</span>
        </div>
        <p style={{ fontSize: '0.85rem', color: 'var(--accent-green)' }}>+10L saved by predictive rain API</p>
      </div>

      <div className="glass-pane col-span-4" style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem' }}>
          <Leaf size={20} color="var(--accent-yellow)" />
          <h3 style={{ margin: 0, color: 'var(--text-muted)' }}>Soil Health Index</h3>
        </div>
        <div style={{ fontSize: '2rem', fontWeight: 700, color: 'white' }}>
          {insights.soilHealth}% <span style={{ fontSize: '1rem', color: 'var(--text-muted)', fontWeight: 400 }}>Good</span>
        </div>
        <div className="progress-bg">
          <div className="progress-fill" style={{ width: `${insights.soilHealth}%`, background: 'var(--accent-yellow)' }}></div>
        </div>
      </div>

      <div className="glass-pane col-span-4" style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem' }}>
          <Target size={20} color="var(--accent-blue)" />
          <h3 style={{ margin: 0, color: 'var(--text-muted)' }}>Efficiency Score</h3>
        </div>
        <div style={{ fontSize: '2rem', fontWeight: 700, color: 'white' }}>
          {insights.efficiencyScore}%
        </div>
        <div className="progress-bg">
          <div className="progress-fill" style={{ width: `${insights.efficiencyScore}%`, background: 'var(--accent-blue)' }}></div>
        </div>
      </div>
    </>
  );
};
