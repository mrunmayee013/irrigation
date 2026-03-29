import React from 'react';
import { Droplets, Power, CloudRain, Activity, WifiOff } from 'lucide-react';

export const DashboardCards = ({ sensorData, statusData }) => {
  if (!sensorData || !statusData) return null;

  const moistureColor = sensorData.soilMoisture < 40 ? 'red' : (sensorData.soilMoisture > 70 ? 'blue' : 'green');
  const pumpIconClass = statusData.pump ? 'sensor-icon-wrapper green pulse' : 'sensor-icon-wrapper red';
  const networkIconClass = statusData.gsmOffline ? 'sensor-icon-wrapper yellow' : 'sensor-icon-wrapper green pulse';

  return (
    <>
      <div className="glass-pane col-span-3">
        <h3 style={{marginBottom: '0.25rem'}}>Average Moisture</h3>
        <p className="subtitle" style={{marginBottom: '1rem'}}>Active Zones: A & B</p>
        <div className="sensor-card">
          <div className={`sensor-icon-wrapper ${moistureColor}`}>
            <Droplets size={28} />
          </div>
          <div style={{width: '100%'}}>
            <div className="sensor-value">{sensorData.soilMoisture}%</div>
            <div className="progress-bg">
              <div className="progress-fill" style={{ width: `${sensorData.soilMoisture}%`, background: `var(--accent-${moistureColor})` }}></div>
            </div>
            <div style={{ display:'flex', justifyContent:'space-between', fontSize:'0.75rem', marginTop:'4px', color:'var(--text-muted)'}}>
              <span>Zone A: {sensorData.zoneA}%</span>
              <span>Zone B: {sensorData.zoneB}%</span>
            </div>
          </div>
        </div>
      </div>

      <div className="glass-pane col-span-3">
        <h3 style={{marginBottom: '0.25rem'}}>Pump Status</h3>
        <p className="subtitle" style={{marginBottom: '1rem'}}>Submersible 2HP</p>
        <div className="sensor-card">
          <div className={pumpIconClass}>
            <Power size={28} />
          </div>
          <div>
            <div className="sensor-value" style={{fontSize: '1.75rem'}}>
              {statusData.pump ? 'ACTIVE' : 'OFF'}
            </div>
          </div>
        </div>
      </div>

      <div className="glass-pane col-span-3">
        <h3 style={{marginBottom: '0.25rem'}}>Weather Forecast</h3>
        <p className="subtitle" style={{marginBottom: '1rem'}}>Live Update</p>
        <div className="sensor-card">
          <div className={`sensor-icon-wrapper ${sensorData.rain ? 'blue pulse' : ''}`}>
            <CloudRain size={28} />
          </div>
          <div>
            <div className="sensor-value" style={{fontSize: '1.75rem'}}>
              {sensorData.rain ? 'RAINING' : 'CLEAR'}
            </div>
            <div style={{ fontSize:'0.85rem', marginTop:'4px', color:'var(--accent-blue)'}}>
              Probability: {sensorData.rainProbability}%
            </div>
          </div>
        </div>
      </div>

      <div className="glass-pane col-span-3">
        <h3 style={{marginBottom: '0.25rem'}}>GSM Network</h3>
        <p className="subtitle" style={{marginBottom: '1rem'}}>Telemetry Connection</p>
        <div className="sensor-card">
          <div className={networkIconClass}>
            {statusData.gsmOffline ? <WifiOff size={28} /> : <Activity size={28} />}
          </div>
          <div>
            <div className="sensor-value" style={{fontSize: '1.75rem', color: statusData.gsmOffline ? 'var(--accent-yellow)' : 'white'}}>
              {statusData.gsmOffline ? 'OFFLINE' : 'ONLINE'}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
