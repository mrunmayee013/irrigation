import React from 'react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Legend } from 'recharts';

export const AnalyticsCharts = ({ analyticsData }) => {
  return (
    <div className="glass-pane" style={{height: '100%', minHeight: '400px'}}>
      <h2 style={{display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem'}}>
        Live Analytics Insights
      </h2>

      <div style={{display: 'grid', gridTemplateColumns: '1fr', gap: '2rem'}}>
        <div>
          <h3 style={{marginBottom: '0.5rem'}}>Soil Moisture Trend</h3>
          <div style={{width: '100%', height: 250}}>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={analyticsData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                <XAxis dataKey="time" stroke="#94a3b8" fontSize={12} tickMargin={10} />
                <YAxis stroke="#94a3b8" domain={[0, 100]} />
                <Tooltip 
                  contentStyle={{backgroundColor: '#1e293b', border: 'none', borderRadius: '8px', color: '#fff'}}
                  itemStyle={{color: '#10b981'}}
                />
                <Legend />
                <Line 
                  type="monotone" 
                  dataKey="soil" 
                  stroke="#10b981" 
                  name="Soil Moisture %" 
                  strokeWidth={3}
                  dot={false}
                  activeDot={{r: 6}}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div>
          <h3 style={{marginBottom: '0.5rem'}}>Water Usage Consumption</h3>
          <div style={{width: '100%', height: 250}}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={analyticsData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                <XAxis dataKey="time" stroke="#94a3b8" fontSize={12} tickMargin={10} />
                <YAxis stroke="#94a3b8" />
                <Tooltip 
                  contentStyle={{backgroundColor: '#1e293b', border: 'none', borderRadius: '8px', color: '#fff'}}
                  itemStyle={{color: '#3b82f6'}}
                  cursor={{fill: 'rgba(255,255,255,0.05)'}}
                />
                <Legend />
                <Bar dataKey="water" fill="#3b82f6" name="Water Usage (L)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};
