import React from 'react';
import { Settings, Play, Square, Leaf } from 'lucide-react';

export const ManualControls = ({ statusData, onControlSubmit }) => {
  const isAuto = statusData.mode === "AUTO";

  const handleModeToggle = (e) => {
    onControlSubmit({ mode: e.target.checked ? "AUTO" : "MANUAL" });
  };

  const handleManualPump = (pumpState) => {
    onControlSubmit({ pump: pumpState });
  };

  const handleCropChange = (e) => {
    onControlSubmit({ crop: e.target.value });
  };

  return (
    <div className="glass-pane" style={{height: '100%', display: 'flex', flexDirection: 'column'}}>
      <div style={{display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem'}}>
        <Settings size={20} color="var(--accent-purple)" />
        <h2 style={{margin: 0}}>Control Panel</h2>
      </div>

      <div className="control-switch">
        <div>
          <h3 style={{color: 'white', marginBottom: '4px'}}>Operation Mode</h3>
          <p style={{fontSize: '0.85rem', color: 'var(--text-muted)'}}>
            AI Auto vs Manual Override
          </p>
        </div>
        <label className="switch">
          <input 
            type="checkbox" 
            checked={isAuto} 
            onChange={handleModeToggle} 
          />
          <span className="slider"></span>
        </label>
      </div>

      <div style={{marginBottom: '1.5rem'}}>
        <h3 style={{display:'flex', alignItems:'center', gap:'0.5rem', marginBottom: '0.75rem'}}>
          <Leaf size={16} color="var(--accent-green)"/> Core Crop Selection
        </h3>
        <select 
          className="select-box" 
          value={statusData.crop} 
          onChange={handleCropChange}
          style={{ width: '100%' }}
        >
          <option value="wheat">Wheat (Threshold 40%)</option>
          <option value="rice">Rice (Threshold 60%)</option>
          <option value="maize">Maize (Threshold 35%)</option>
        </select>
        <p className="subtitle" style={{marginTop:'0.5rem', fontSize:'0.75rem'}}>
          Updates backend ML threshold settings instantly.
        </p>
      </div>

      <div style={{marginTop: 'auto'}}>
        <h3 style={{marginBottom: '1rem'}}>Manual Pump Override</h3>
        <p className="subtitle" style={{fontSize: '0.85rem'}}>
          {isAuto 
            ? "Switch to MANUAL mode to use overrides." 
            : `Network Status: ${statusData.gsmOffline ? 'GSM Active. Fallback SMS ready.' : 'Online'}`}
        </p>

        <div style={{display: 'flex', gap: '1rem'}}>
          <button 
            className="btn btn-primary" 
            style={{flex: 1}}
            disabled={isAuto || statusData.pump}
            onClick={() => handleManualPump(true)}
          >
            <Play size={18} /> Turn ON
          </button>
          <button 
            className="btn btn-danger" 
            style={{flex: 1}}
            disabled={isAuto || !statusData.pump}
            onClick={() => handleManualPump(false)}
          >
            <Square size={18} /> Turn OFF
          </button>
        </div>
      </div>
    </div>
  );
};
