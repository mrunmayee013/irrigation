import React from 'react';
import { Lightbulb, Info, AlertTriangle, CloudRain, Droplets } from 'lucide-react';

export const SmartRecommendation = ({ recommendation, statusData }) => {
  if (!recommendation) return null;

  return (
    <div className="glass-pane highlight col-span-12" style={{ display: 'flex', gap: '2rem', alignItems: 'center', margin: '2rem 0' }}>
      
      <div style={{ flex: '1', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', color: 'var(--accent-purple)' }}>
          <Lightbulb size={24} />
          <h2 style={{ fontSize: '1.25rem', margin: 0 }}>Smart AI Recommendation</h2>
          <span style={{ fontSize: '0.8rem', background: 'rgba(139, 92, 246, 0.2)', padding: '2px 8px', borderRadius: '12px' }}>
            Powered by ML Engine
          </span>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1rem' }}>
          
          <div style={{ background: 'rgba(0,0,0,0.2)', padding: '1rem', borderRadius: '12px' }}>
             <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>Soil Status Analysis</p>
             <p style={{ fontSize: '1.1rem', fontWeight: 600, color: recommendation.soilStatus === 'Low' ? 'var(--accent-red)' : 'var(--accent-green)' }}>
               {recommendation.soilStatus} Moisture Level
             </p>
             <p style={{ fontSize: '0.85rem', marginTop: '4px' }}>Crop Selected: <span style={{textTransform:'capitalize', color:'var(--accent-blue)'}}>{statusData.crop}</span></p>
          </div>

          <div style={{ background: 'rgba(0,0,0,0.2)', padding: '1rem', borderRadius: '12px' }}>
             <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>Water Need Prediction</p>
             <p style={{ fontSize: '1.1rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
               <Droplets size={16} color="var(--accent-blue)" /> {recommendation.waterNeeded} Liters Target
             </p>
          </div>

          <div style={{ background: 'rgba(0,0,0,0.2)', padding: '1rem', borderRadius: '12px' }}>
             <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>Fertilizer Scheduler</p>
             <p style={{ fontSize: '1.1rem', fontWeight: 600 }}>Type: {recommendation.fertilizer}</p>
             <p style={{ fontSize: '0.85rem', color: 'var(--accent-yellow)', marginTop: '4px' }}>Next application in {recommendation.ferDays} days</p>
          </div>

          <div style={{ background: 'rgba(0,0,0,0.2)', padding: '1rem', borderRadius: '12px' }}>
             <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>Automated Action</p>
             <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '4px' }}>
               {recommendation.action.includes("ON") ? <AlertTriangle size={18} color="var(--accent-blue)" /> : <Info size={18} color="var(--accent-green)" />}
               <span style={{ fontSize: '1.1rem', fontWeight: 700, color: recommendation.action.includes("ON") ? 'var(--accent-blue)' : 'var(--accent-green)' }}>
                 {recommendation.action}
               </span>
             </div>
          </div>

        </div>
      </div>
    </div>
  );
};
