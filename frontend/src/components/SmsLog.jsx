import React from 'react';
import { Smartphone } from 'lucide-react';

export const SmsLog = ({ logs }) => {
  return (
    <div className="glass-pane" style={{height: '100%', display: 'flex', flexDirection: 'column'}}>
      <div style={{display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem'}}>
        <Smartphone size={20} color="var(--accent-blue)" />
        <h2 style={{margin: 0}}>GSM SMS Logs</h2>
      </div>

      {logs.length === 0 ? (
        <div style={{textAlign: 'center', color: 'var(--text-muted)', marginTop: '2rem'}}>
          No GSM Activity Recorded Yet
        </div>
      ) : (
        <ul className="log-list">
          {logs.map((log, index) => (
            <li key={index} className="log-item">
              <span className="log-time">
                {new Date(log.time).toLocaleTimeString()}
              </span>
              <span className="log-msg">{log.message}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};
