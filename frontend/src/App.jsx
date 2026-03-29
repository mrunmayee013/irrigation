import React, { useState, useEffect } from 'react';
import { Sidebar } from './components/Sidebar';
import { TopBar } from './components/TopBar';
import { DashboardCards } from './components/DashboardCards';
import { SmartRecommendation } from './components/SmartRecommendation';
import { InsightCards } from './components/InsightCards';
import { ManualControls } from './components/ManualControls';
import { AnalyticsCharts } from './components/AnalyticsCharts';
import { SmsLog } from './components/SmsLog';
import { AlertCircle, AlertTriangle } from 'lucide-react';

const API_BASE = 'http://localhost:3000';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [sensorData, setSensorData] = useState({ soilMoisture: 0, zoneA: 0, zoneB: 0, rain: false, rainProbability: 0, alerts: [], recommendation: null });
  const [statusData, setStatusData] = useState({ mode: 'AUTO', pump: false, crop: 'wheat', gsmOffline: false });
  const [analyticsData, setAnalyticsData] = useState([]);
  const [insightsData, setInsightsData] = useState({ waterSaved: 0, efficiencyScore: 100, soilHealth: 100 });
  const [logs, setLogs] = useState([]);
  const [connectionError, setConnectionError] = useState(false);

  const fetchDashboardData = async () => {
    try {
      const [sensorRes, statusRes, analyticsRes, logsRes, insightsRes] = await Promise.all([
        fetch(`${API_BASE}/sensor-data`),
        fetch(`${API_BASE}/status`),
        fetch(`${API_BASE}/analytics`),
        fetch(`${API_BASE}/logs`),
        fetch(`${API_BASE}/insights`)
      ]);
      
      if (!sensorRes.ok) throw new Error("Network Error");

      setSensorData(await sensorRes.json());
      setStatusData(await statusRes.json());
      setAnalyticsData(await analyticsRes.json());
      setLogs(await logsRes.json());
      setInsightsData(await insightsRes.json());
      
      setConnectionError(false);
    } catch (error) {
      console.error('Error fetching data:', error);
      setConnectionError(true);
    }
  };

  useEffect(() => {
    fetchDashboardData();
    const intervalId = setInterval(fetchDashboardData, 10000); // Slower polling for less noise
    return () => clearInterval(intervalId);
  }, []);

  const handleControlSubmit = async (payload) => {
    try {
      await fetch(`${API_BASE}/control`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      fetchDashboardData();
    } catch (error) {
      console.error('Error sending control command:', error);
    }
  };

  return (
    <div className="app-layout">
      {/* Sidebar Navigation */}
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Main Dashboard Content */}
      <main className="main-content">
        <TopBar sensorData={sensorData} statusData={statusData} />

        <div className="dashboard-grid">
          {/* Global Alerts */}
          <div className="col-span-12 alerts-container">
            {connectionError && (
              <div className="alert alert-danger">
                <AlertCircle /> Backend connection lost. Please ensure the server is running on port 3000.
              </div>
            )}
            {activeTab === 'dashboard' && sensorData.alerts && sensorData.alerts.length > 0 && sensorData.alerts.map((alertStr, idx) => (
              <div key={idx} className={`alert ${alertStr.includes('WARNING') || alertStr.includes('Low') ? 'alert-danger' : 'alert-warning'}`}>
                <AlertTriangle /> {alertStr}
              </div>
            ))}
          </div>

          {/* Tab Views */}
          {activeTab === 'dashboard' && (
            <>
              {/* USP Smart AI Engine */}
              <SmartRecommendation recommendation={sensorData.recommendation} statusData={statusData} />
              
              <div className="col-span-12">
                <h2 style={{fontSize:'1.25rem', marginBottom:'1rem'}}>Hardware Status</h2>
              </div>
              <DashboardCards sensorData={sensorData} statusData={statusData} />
            </>
          )}

          {activeTab === 'controls' && (
            <>
              <div className="col-span-8">
                <ManualControls statusData={statusData} onControlSubmit={handleControlSubmit} />
              </div>
              <div className="col-span-4">
                <SmsLog logs={logs} />
              </div>
            </>
          )}

          {activeTab === 'analytics' && (
            <>
              <InsightCards insights={insightsData} />
              <div className="col-span-12" style={{marginTop:'1.5rem'}}>
                <AnalyticsCharts analyticsData={analyticsData} />
              </div>
            </>
          )}

          {activeTab === 'alerts' && (
            <div className="col-span-12 glass-pane" style={{minHeight:'600px'}}>
              <h2>System Alerts Log</h2>
              <p className="subtitle" style={{marginBottom:'2rem'}}>Live automated diagnostics</p>
              
              <div className="alerts-container">
                {sensorData.alerts?.length === 0 ? (
                  <div style={{color:'var(--text-muted)'}}>All systems optimal. No active alerts.</div>
                ) : (
                  sensorData.alerts?.map((alertStr, idx) => (
                    <div key={idx} className={`alert ${alertStr.includes('WARNING') || alertStr.includes('Low') ? 'alert-danger' : 'alert-warning'}`}>
                      <AlertTriangle /> {alertStr}
                    </div>
                  ))
                )}
                
                {/* Always show SMS/GSM logs here too */}
                <h3 style={{marginTop: '2rem', marginBottom: '1rem'}}>Recent GSM Network Activity</h3>
                <ul className="log-list" style={{maxHeight:'none'}}>
                  {logs.map((log, index) => (
                    <li key={index} className="log-item">
                       <span className="log-time">{new Date(log.time).toLocaleTimeString()}</span>
                       <span className="log-msg">{log.message}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}

        </div>
      </main>
    </div>
  );
}

export default App;
