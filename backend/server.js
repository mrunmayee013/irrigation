import express from "express";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

const PORT = 3000;

// Crop thresholds & logic
const cropData = {
  wheat: { threshold: 40, waterNeed: 14, fertilizer: 'Urea', ferDays: 3 },
  rice: { threshold: 60, waterNeed: 25, fertilizer: 'NPK', ferDays: 2 },
  maize: { threshold: 35, waterNeed: 10, fertilizer: 'DAP', ferDays: 5 }
};

// Simulation State 
let systemState = {
  mode: "AUTO", 
  pumpStatus: false,
  soilMoisture: 32, // Primary overall average or generic zone
  zoneA: 32,
  zoneB: 45,
  rainProbability: 20, 
  rain: false,
  waterUsage: 25, // Daily usage simulated
  waterSaved: 0,
  soilHealth: 78,
  efficiencyScore: 85,
  currentCrop: "wheat",
  gsmOffline: false // To simulate offline mode / GSM fallback
};

let alerts = [];
let smsLogs = [];
let history = []; 

// Simulated Clock spanning 3 hours per tick for long-term analytics representation
let simulatedClock = new Date();
simulatedClock.setHours(0, 0, 0, 0);

// Engine Heartbeat
setInterval(() => {
  // Update rain probability (slowed down for stability)
  if (Math.random() > 0.8) {
    systemState.rainProbability += (Math.random() > 0.5 ? 10 : -10);
    // Clamp to [0,100]
    systemState.rainProbability = Math.max(0, Math.min(100, systemState.rainProbability));
  }

  // Rain event driven by probability
  if (systemState.rainProbability > 70) {
    systemState.rain = true;
  } else if (systemState.rainProbability < 40) {
    systemState.rain = false;
  }

  // Moisture mechanics (stabilized changes)
  const rate = systemState.pumpStatus ? (Math.random() * 2 + 0.5) : (- (Math.random() * 1 + 0.2));
  const rainBonus = systemState.rain ? (Math.random() * 2 + 0.5) : 0;
  
  systemState.zoneA = Math.min(100, Math.max(0, systemState.zoneA + rate + rainBonus));
  systemState.zoneB = Math.min(100, Math.max(0, systemState.zoneB + (rate * 0.8) + rainBonus)); // Zone B dries slightly different
  systemState.soilMoisture = (systemState.zoneA + systemState.zoneB) / 2;

  // AI Predictive Logic (Adaptive)
  const threshold = cropData[systemState.currentCrop].threshold;
  alerts = []; 
  
  if (systemState.rain) {
    alerts.push(`Rain Detected! Natural irrigation ongoing.`);
  }
  
  // Predictive: "Will it drop below threshold in 6 simulated hours?"
  // Say 1 hour = 2 ticks. 6 hours = 12 ticks. Max drop approx 24 points.
  const predictedMoisture = systemState.soilMoisture - 15;
  if (predictedMoisture < threshold && !systemState.rain && systemState.rainProbability < 60) {
    if (systemState.soilMoisture > threshold + 5) {
      alerts.push(`Predictive AI: Moisture will drop below threshold soon.`);
    }
  }

  if (systemState.soilMoisture < threshold) {
    alerts.push(`Low Soil Moisture! Below ${threshold}% threshold for ${systemState.currentCrop}.`);
  }

  // AUTO Mode pump decision making
  if (systemState.mode === "AUTO") {
    // If it's expected to rain highly, skipping irrigation.
    if (systemState.soilMoisture < threshold) {
      if (systemState.rainProbability > 80) {
        // Smart override
        if (systemState.pumpStatus) {
           systemState.pumpStatus = false;
           smsLogs.unshift({ message: "AUTO PREDICT: Skipped irrigation due to 80%+ rain prob.", time: new Date() });
           systemState.waterSaved += 10;
        }
      } else {
        if (!systemState.pumpStatus && !systemState.rain) {
          systemState.pumpStatus = true;
          smsLogs.unshift({ message: "AUTO: Pump turned ON due to low moisture.", time: new Date() });
        }
      }
    } else {
      if (systemState.pumpStatus) {
        systemState.pumpStatus = false;
        smsLogs.unshift({ message: "AUTO: Pump turned OFF (moisture sufficient).", time: new Date() });
      }
    }
  }

  // Updates & Tracking
  if (systemState.pumpStatus && systemState.rain) {
    alerts.push("WARNING: Dry Run/Inefficiency (Pump ON while raining)!");
    systemState.efficiencyScore -= 1; 
  }

  if (systemState.pumpStatus) {
    systemState.waterUsage += Math.random() * 2 + 1;
  }
  
  // Random GSM toggle (simulate network issues)
  if (Math.random() > 0.95) systemState.gsmOffline = !systemState.gsmOffline;
  
  // Health & Efficiency natural scaling back
  systemState.efficiencyScore = Math.min(100, Math.max(0, systemState.efficiencyScore + (systemState.pumpStatus && !systemState.rain ? 0.2 : 0)));
  systemState.soilHealth = Math.min(100, Math.max(0, 100 - Math.abs(systemState.soilMoisture - 60))); 

  if (smsLogs.length > 20) smsLogs.pop();

  // Advance the simulated clock by 3 hours every tick for the charts
  simulatedClock.setHours(simulatedClock.getHours() + 3);

  history.push({
    time: simulatedClock.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    soil: Math.round(systemState.soilMoisture),
    water: Math.round(systemState.waterUsage),
  });

  if (history.length > 25) history.shift();

}, 10000); // Slower simulation heartbeat

// --- APIs ---

app.get("/sensor-data", (req, res) => {
  const cData = cropData[systemState.currentCrop];
  
  // Generate UPS Smart Recommendation dynamically based on current ticks
  const recommendation = {
    soilStatus: systemState.soilMoisture < cData.threshold ? "Low" : (systemState.soilMoisture > cData.threshold + 20 ? "High" : "Good"),
    waterNeeded: systemState.soilMoisture < cData.threshold ? cData.waterNeed : 0,
    fertilizer: cData.fertilizer,
    ferDays: cData.ferDays,
    action: systemState.pumpStatus ? "Keep Pump ON" : (systemState.soilMoisture < cData.threshold && systemState.rainProbability < 70 ? "Turn Pump ON" : "No Action Needed")
  };

  res.json({
    soilMoisture: Math.round(systemState.soilMoisture),
    zoneA: Math.round(systemState.zoneA),
    zoneB: Math.round(systemState.zoneB),
    rain: systemState.rain,
    rainProbability: Math.round(systemState.rainProbability),
    alerts: alerts,
    recommendation
  });
});

app.get("/status", (req, res) => {
  res.json({
    mode: systemState.mode,
    pump: systemState.pumpStatus,
    crop: systemState.currentCrop,
    gsmOffline: systemState.gsmOffline
  });
});

app.get("/insights", (req, res) => {
  res.json({
    waterUsage: Math.round(systemState.waterUsage),
    waterSaved: Math.round(systemState.waterSaved),
    efficiencyScore: Math.round(systemState.efficiencyScore),
    soilHealth: Math.round(systemState.soilHealth)
  });
});

app.post("/control", (req, res) => {
  const { mode, pump, crop } = req.body;
  
  if (crop && cropData[crop]) {
    systemState.currentCrop = crop;
    smsLogs.unshift({ message: `Crop changed to ${crop.toUpperCase()}`, time: new Date() });
  }

  if (mode !== undefined) {
    systemState.mode = mode;
    smsLogs.unshift({ message: `System mode changed to ${mode}`, time: new Date() });
  }

  if (pump !== undefined && systemState.mode === "MANUAL") {
    systemState.pumpStatus = pump;
    smsLogs.unshift({ 
      message: `MANUAL OVERRIDE: Pump forced ${pump ? 'ON' : 'OFF'} via ${systemState.gsmOffline ? 'GSM' : 'Dashboard'}.`, 
      time: new Date() 
    });
  }

  res.json({ success: true, state: systemState });
});

app.get("/analytics", (req, res) => {
  res.json(history);
});

app.get("/logs", (req, res) => {
  res.json(smsLogs);
});

app.listen(PORT, () => {
  console.log(`Advanced Smart Irrigation Engine running on http://localhost:${PORT}`);
});
