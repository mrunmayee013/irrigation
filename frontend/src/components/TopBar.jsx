import React from 'react';
import { Cloud, Sun, Droplets } from 'lucide-react';

export const TopBar = ({ sensorData, statusData }) => {
  return (
    <div className="topbar">
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
        <h2 style={{ fontSize: '1.25rem' }}>Dashboard Overview</h2>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
        {/* Weather Summary */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', background: 'rgba(255,255,255,0.05)', padding: '0.5rem 1rem', borderRadius: '24px' }}>
          {sensorData.rain ? <Cloud color="var(--accent-blue)" size={18} /> : <Sun color="var(--accent-yellow)" size={18} />}
          <span style={{ fontSize: '0.9rem', fontWeight: 500 }}>
            {sensorData.rain ? 'Raining' : 'Clear'} (Prob: {sensorData.rainProbability || 0}%)
          </span>
        </div>

        {/* Selected Crop Badge */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Droplets size={16} color="var(--accent-green)" />
          <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Crop:</span>
          <span style={{ fontWeight: 600, color: 'var(--accent-green)', textTransform: 'capitalize' }}>
            {statusData.crop || 'Unknown'}
          </span>
        </div>

        {/* Mode Indicator */}
        <div style={{ padding: '0.25rem 0.75rem', borderRadius: '4px', fontSize: '0.85rem', fontWeight: 600, background: statusData.mode === 'AUTO' ? 'rgba(59,130,246,0.2)' : 'rgba(245,158,11,0.2)', color: statusData.mode === 'AUTO' ? 'var(--accent-blue)' : 'var(--accent-yellow)' }}>
          MODE: {statusData.mode}
        </div>
      </div>
    </div>
  );
};
