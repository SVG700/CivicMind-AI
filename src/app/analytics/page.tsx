"use client";

import React, { useState, useEffect } from "react";
import { useApp } from "@/context/AppContext";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { 
  ResponsiveContainer, 
  LineChart, 
  Line, 
  BarChart, 
  Bar, 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  Tooltip, 
  Legend, 
  CartesianGrid,
  ReferenceLine
} from "recharts";
import { 
  Droplet, 
  Trash2, 
  Activity, 
  Truck, 
  Download, 
  Cpu, 
  AlertTriangle,
  Thermometer,
  Wind
} from "lucide-react";

export default function AnalyticsPage() {
  const { theme } = useApp();
  const [activeTab, setActiveTab] = useState<"flood" | "waste" | "health" | "logistics" >("flood");
  const [timeRange, setTimeRange] = useState("7d");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const floodHistorical = [
    { name: "Day 1", level: 0.8, threshold: 1.8, prediction: 0.8 },
    { name: "Day 2", level: 0.9, threshold: 1.8, prediction: 0.95 },
    { name: "Day 3", level: 1.1, threshold: 1.8, prediction: 1.2 },
    { name: "Day 4", level: 1.4, threshold: 1.8, prediction: 1.55 },
    { name: "Day 5", level: 1.88, threshold: 1.8, prediction: 1.95 },
    { name: "Day 6", level: null, threshold: 1.8, prediction: 2.15 },
    { name: "Day 7", level: null, threshold: 1.8, prediction: 1.7 },
  ];

  const wasteTrend = [
    { name: "Mon", fill: 42, threshold: 80 },
    { name: "Tue", fill: 50, threshold: 80 },
    { name: "Wed", fill: 68, threshold: 80 },
    { name: "Thu", fill: 74, threshold: 80 },
    { name: "Fri", fill: 82, threshold: 80 },
    { name: "Sat", fill: 92, threshold: 80 },
    { name: "Sun", fill: 70, threshold: 80 },
  ];

  const healthDetail = [
    { date: "Mon", pm25: 85, respiratory: 12 },
    { date: "Tue", pm25: 92, respiratory: 14 },
    { date: "Wed", pm25: 110, respiratory: 19 },
    { date: "Thu", pm25: 140, respiratory: 24 },
    { date: "Fri", pm25: 145, respiratory: 28 },
    { date: "Sat", pm25: 120, respiratory: 35 },
    { date: "Sun", pm25: 95, respiratory: 42 },
  ];

  const logisticsDetail = [
    { name: "Dispatch A", active: 12, standby: 3 },
    { name: "Dispatch B", active: 8, standby: 5 },
    { name: "Dispatch C", active: 15, standby: 2 },
    { name: "Dispatch D", active: 5, standby: 8 },
  ];

  const getTabButtonStyle = (tabName: typeof activeTab) => {
    const isActive = activeTab === tabName;
    return cn(
      "relative px-4 py-2.5 rounded-xl text-xs font-semibold flex items-center gap-2 transition-all cursor-pointer",
      isActive 
        ? "bg-slate-900 border border-slate-800 text-cyan-405 font-bold" 
        : "text-slate-450 hover:text-white"
    );
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.05 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    show: { opacity: 1, y: 0, transition: { type: "spring" as const, stiffness: 260, damping: 25 } }
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="show"
      className="space-y-8"
    >
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight bg-gradient-to-r from-white via-slate-100 to-slate-400 dark:from-white dark:via-slate-100 dark:to-slate-400 light:from-slate-900 light:via-slate-800 light:to-slate-600 bg-clip-text text-transparent">
            Telemetry Analytics Center
          </h1>
          <p className="text-slate-400 dark:text-slate-400 light:text-slate-650 text-xs mt-1 font-medium">
            Deep dive data visualization, historical correlations, and predictive analysis variables.
          </p>
        </div>

        {/* Global options */}
        <div className="flex items-center gap-3">
          <div className={cn(
            "bg-slate-950/70 border border-slate-850 p-1 rounded-xl flex gap-1",
            theme === "light" && "bg-white border-slate-200"
          )}>
            {["24h", "7d", "30d"].map(r => (
              <button
                key={r}
                onClick={() => setTimeRange(r)}
                className={cn(
                  "px-2.5 py-1 rounded-lg text-[10px] font-mono font-bold uppercase cursor-pointer",
                  timeRange === r 
                    ? "bg-slate-800 text-white"
                    : "text-slate-500 hover:text-slate-350"
                )}
              >
                {r}
              </button>
            ))}
          </div>

          <button className={cn(
            "h-10 px-3.5 rounded-xl bg-slate-900 border border-slate-850 hover:border-slate-800 text-slate-300 hover:text-white flex items-center gap-2 text-xs font-semibold cursor-pointer border border-cyan-500/10",
            theme === "light" && "bg-white border-slate-200 text-slate-700 hover:bg-slate-50 hover:text-slate-900"
          )}>
            <Download className="w-3.5 h-3.5" />
            <span>Export CSV</span>
          </button>
        </div>
      </div>

      {/* Tabs list selector */}
      <div className="flex overflow-x-auto border-b border-slate-850 dark:border-slate-850 light:border-slate-200 pb-2 gap-2">
        <button onClick={() => setActiveTab("flood")} className={getTabButtonStyle("flood")}>
          <Droplet className="w-4 h-4 text-cyan-405" />
          <span>Flood & Saturation</span>
        </button>
        <button onClick={() => setActiveTab("waste")} className={getTabButtonStyle("waste")}>
          <Trash2 className="w-4 h-4 text-amber-500" />
          <span>Waste Accumulations</span>
        </button>
        <button onClick={() => setActiveTab("health")} className={getTabButtonStyle("health")}>
          <Activity className="w-4 h-4 text-emerald-400" />
          <span>Healthcare Correlations</span>
        </button>
        <button onClick={() => setActiveTab("logistics")} className={getTabButtonStyle("logistics")}>
          <Truck className="w-4 h-4 text-blue-400" />
          <span>Resource Logistics</span>
        </button>
      </div>

      {/* Dynamic Tab view rendering */}
      {activeTab === "flood" && (
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          {/* Main Chart Card */}
          <motion.div 
            variants={itemVariants}
            className={cn(
              "xl:col-span-2 p-6 rounded-3xl bg-slate-950/40 border border-slate-800/80 flex flex-col justify-between shadow-sm glass-panel",
              theme === "light" && "bg-white border-slate-200"
            )}
          >
            <div className="flex justify-between items-start mb-6">
              <div>
                <h3 className="text-xs font-bold tracking-wider font-mono uppercase text-slate-400">
                  Ward 4 Sensor Inundation History
                </h3>
                <p className="text-xs text-slate-500 mt-1 font-semibold">Water level readings (meters) vs risk threshold and 48h predictions</p>
              </div>
              <span className="text-[9px] text-rose-400 bg-rose-500/10 border border-rose-500/25 px-2 py-0.5 rounded font-mono font-bold animate-pulse">
                THRESHOLD EXCEEDED (DAY 5)
              </span>
            </div>
            
            <div className="h-80 w-full text-xs">
              {mounted ? (
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={floodHistorical} margin={{ top: 5, right: 10, left: -20, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.015)" />
                    <XAxis dataKey="name" stroke="#475569" />
                    <YAxis stroke="#475569" domain={[0, 2.5]} />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: "#07090F", 
                        borderColor: "rgba(255,255,255,0.08)",
                        borderRadius: "16px",
                        color: "#cbd5e1"
                      }} 
                    />
                    <Legend iconType="circle" />
                    <ReferenceLine y={1.8} stroke="#ef4444" strokeWidth={1.5} strokeDasharray="4 4" label={{ value: "Risk Threshold (1.8m)", fill: "#ef4444", position: "insideTopRight", fontSize: 9 }} />
                    <Line type="monotone" dataKey="level" name="Observed Level (m)" stroke="#06b6d4" strokeWidth={2.8} activeDot={{ r: 6 }} dot={{ r: 4 }} connectNulls />
                    <Line type="monotone" dataKey="prediction" name="Predictive Model" stroke="#f59e0b" strokeWidth={2} strokeDasharray="5 5" dot={{ r: 2 }} />
                  </LineChart>
                </ResponsiveContainer>
              ) : (
                <div className="h-full flex items-center justify-center text-slate-500">Loading charts...</div>
              )}
            </div>
          </motion.div>

          {/* Side stats card */}
          <div className="flex flex-col gap-6">
            <motion.div 
              variants={itemVariants}
              className={cn(
                "p-6 rounded-3xl bg-slate-950/40 border border-slate-800/80 space-y-4 shadow-sm glass-panel",
                theme === "light" && "bg-white border-slate-200"
              )}
            >
              <h3 className="text-xs font-bold tracking-wider font-mono uppercase text-slate-400">
                Flood Sensor Telemetry Stats
              </h3>
              
              <div className="space-y-3.5 font-mono text-xs">
                <div className="flex justify-between items-center pb-2 border-b border-slate-850/60 text-slate-400">
                  <span>UPSTREAM INFLOW:</span>
                  <span className="text-slate-205 font-bold">480 m³/s (+8%)</span>
                </div>
                <div className="flex justify-between items-center pb-2 border-b border-slate-850/60 text-slate-400">
                  <span>SOIL SATURATION:</span>
                  <span className="text-rose-400 font-bold">94.1% (Critical)</span>
                </div>
                <div className="flex justify-between items-center pb-2 border-b border-slate-850/60 text-slate-400">
                  <span>PUMP CAPACITY:</span>
                  <span className="text-emerald-400 font-bold">Active (4/4 Units)</span>
                </div>
                <div className="flex justify-between items-center text-slate-400">
                  <span>BARRIER ELEVATION:</span>
                  <span className="text-cyan-405 font-bold font-extrabold">Stage 2 Deployed</span>
                </div>
              </div>
            </motion.div>

            <motion.div 
              variants={itemVariants}
              className={cn(
                "p-6 rounded-3xl bg-slate-950/40 border border-slate-800/80 space-y-3.5 shadow-sm glass-panel",
                theme === "light" && "bg-white border-slate-200"
              )}
            >
              <div className="flex items-center gap-2">
                <Cpu className="w-4 h-4 text-cyan-400 animate-pulse" />
                <h3 className="text-xs font-bold font-mono uppercase tracking-wider text-slate-350">
                  Model Specifications
                </h3>
              </div>
              <p className="text-[10px] text-slate-450 leading-relaxed font-semibold">
                BigQuery ML Auto-Regressor integrated. Models are retrained daily on cumulative catchment sensors.
              </p>
              <div className="grid grid-cols-2 gap-2 text-[10px] font-mono">
                <div className="p-2.5 rounded-xl bg-slate-950/70 border border-slate-850/80">
                  <span className="text-slate-500 block">R² ACCURACY</span>
                  <span className="text-slate-200 font-extrabold">0.941</span>
                </div>
                <div className="p-2.5 rounded-xl bg-slate-950/70 border border-slate-850/80">
                  <span className="text-slate-500 block">LATENCY BIAS</span>
                  <span className="text-slate-200 font-extrabold">-0.02m</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      )}

      {activeTab === "waste" && (
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          <motion.div 
            variants={itemVariants}
            className={cn(
              "xl:col-span-2 p-6 rounded-3xl bg-slate-950/40 border border-slate-800/80 flex flex-col justify-between shadow-sm glass-panel",
              theme === "light" && "bg-white border-slate-200"
            )}
          >
            <div className="mb-6">
              <h3 className="text-xs font-bold tracking-wider font-mono uppercase text-slate-400">
                Ward-Wise Waste Fill Progression
              </h3>
              <p className="text-xs text-slate-500 mt-1 font-semibold">Current collection capacity trends vs normal overflow boundaries</p>
            </div>
            
            <div className="h-80 w-full text-xs">
              {mounted ? (
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={wasteTrend} margin={{ top: 5, right: 10, left: -20, bottom: 5 }}>
                    <defs>
                      <linearGradient id="wasteGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#eab308" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#eab308" stopOpacity={0.0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.015)" />
                    <XAxis dataKey="name" stroke="#475569" />
                    <YAxis stroke="#475569" domain={[0, 100]} />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: "#07090F", 
                        borderColor: "rgba(255,255,255,0.08)",
                        borderRadius: "16px",
                        color: "#cbd5e1"
                      }} 
                    />
                    <Legend />
                    <ReferenceLine y={80} stroke="#ef4444" strokeWidth={1} strokeDasharray="3 3" label={{ value: "Overflow Danger", fill: "#ef4444", position: "insideTopLeft", fontSize: 9 }} />
                    <Area type="monotone" dataKey="fill" name="Aggregate Fill %" stroke="#eab308" fill="url(#wasteGrad)" strokeWidth={2.5} />
                  </AreaChart>
                </ResponsiveContainer>
              ) : (
                <div className="h-full flex items-center justify-center text-slate-500">Loading charts...</div>
              )}
            </div>
          </motion.div>

          <motion.div 
            variants={itemVariants}
            className={cn(
              "p-6 rounded-3xl bg-slate-950/40 border border-slate-800/80 space-y-4 shadow-sm glass-panel",
              theme === "light" && "bg-white border-slate-200"
            )}
          >
            <h3 className="text-xs font-bold tracking-wider font-mono uppercase text-slate-400">
              Sanitation Fleet Telemetry
            </h3>
            
            <div className="space-y-4 text-xs font-mono">
              <div className="flex justify-between items-center border-b border-slate-850/60 pb-2 text-slate-400">
                <span>TRUCKS DISPATCHED:</span>
                <span className="text-slate-200 font-bold">14 / 16 Vehicles</span>
              </div>
              <div className="flex justify-between items-center border-b border-slate-850/60 pb-2 text-slate-400">
                <span>COMPLETED ROUTINGS:</span>
                <span className="text-slate-200 font-bold">82% on schedule</span>
              </div>
              <div className="flex justify-between items-center border-b border-slate-850/60 pb-2 text-slate-400">
                <span>FUEL EFFICIENCY STATUS:</span>
                <span className="text-emerald-450 font-bold">Nominal</span>
              </div>
              <div className="flex justify-between items-center text-slate-400">
                <span>IoT OVERFLOW ALERTS:</span>
                <span className="text-amber-450 font-bold">7 Locations</span>
              </div>
            </div>
          </motion.div>
        </div>
      )}

      {activeTab === "health" && (
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          <motion.div 
            variants={itemVariants}
            className={cn(
              "xl:col-span-2 p-6 rounded-3xl bg-slate-950/40 border border-slate-800/80 flex flex-col justify-between shadow-sm glass-panel",
              theme === "light" && "bg-white border-slate-200"
            )}
          >
            <div className="mb-6">
              <h3 className="text-xs font-bold tracking-wider font-mono uppercase text-slate-400">
                Air Quality Index & Respiratory Spikes
              </h3>
              <p className="text-xs text-slate-500 mt-1 font-semibold">Correlation: Local PM2.5 levels (µg/m³) vs Ward clinic respiratory intakes</p>
            </div>
            
            <div className="h-80 w-full text-xs">
              {mounted ? (
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={healthDetail} margin={{ top: 5, right: 10, left: -20, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.015)" />
                    <XAxis dataKey="date" stroke="#475569" />
                    <YAxis stroke="#475569" />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: "#07090F", 
                        borderColor: "rgba(255,255,255,0.08)",
                        borderRadius: "16px",
                        color: "#cbd5e1"
                      }} 
                    />
                    <Legend />
                    <Bar dataKey="pm25" name="PM 2.5 Value" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="respiratory" name="Respiratory Vis." fill="#10b981" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              ) : (
                <div className="h-full flex items-center justify-center text-slate-500">Loading charts...</div>
              )}
            </div>
          </motion.div>

          <div className="flex flex-col gap-6">
            <motion.div 
              variants={itemVariants}
              className={cn(
                "p-6 rounded-3xl bg-slate-950/40 border border-slate-800/80 space-y-4 shadow-sm glass-panel",
                theme === "light" && "bg-white border-slate-200"
              )}
            >
              <h3 className="text-xs font-bold tracking-wider font-mono uppercase text-slate-400">
                Epidemiological Diagnostics
              </h3>
              
              <div className="space-y-3.5 text-xs font-mono">
                <div className="flex items-center justify-between border-b border-slate-850/60 pb-2 text-slate-400">
                  <div className="flex items-center gap-1">
                    <Thermometer className="w-3.5 h-3.5 text-rose-400" />
                    <span>AVG BODY TEMP:</span>
                  </div>
                  <span className="text-slate-200 font-bold">98.8 F (Safe)</span>
                </div>
                <div className="flex items-center justify-between border-b border-slate-850/60 pb-2 text-slate-400">
                  <div className="flex items-center gap-1">
                    <Wind className="w-3.5 h-3.5 text-blue-400" />
                    <span>SO2 ANOMALY:</span>
                  </div>
                  <span className="text-emerald-400 font-bold font-mono">None</span>
                </div>
                <div className="flex justify-between items-center text-slate-400">
                  <span>CLINICAL NURSE CAPAC:</span>
                  <span className="text-slate-200 font-bold">78% Available</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      )}

      {activeTab === "logistics" && (
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          <motion.div 
            variants={itemVariants}
            className={cn(
              "xl:col-span-2 p-6 rounded-3xl bg-slate-950/40 border border-slate-800/80 flex flex-col justify-between shadow-sm glass-panel",
              theme === "light" && "bg-white border-slate-200"
            )}
          >
            <div className="mb-6">
              <h3 className="text-xs font-bold tracking-wider font-mono uppercase text-slate-400">
                Operational Dispatch Asset Ratios
              </h3>
              <p className="text-xs text-slate-500 mt-1 font-semibold">Resource allocation by sector - Active vs Standby reserves</p>
            </div>
            
            <div className="h-80 w-full text-xs">
              {mounted ? (
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={logisticsDetail} margin={{ top: 5, right: 10, left: -20, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.015)" />
                    <XAxis dataKey="name" stroke="#475569" />
                    <YAxis stroke="#475569" />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: "#07090F", 
                        borderColor: "rgba(255,255,255,0.08)",
                        borderRadius: "16px",
                        color: "#cbd5e1"
                      }} 
                    />
                    <Legend />
                    <Bar dataKey="active" name="Active Dispatched" fill="#06b6d4" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="standby" name="Standby Reserves" fill="#475569" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              ) : (
                <div className="h-full flex items-center justify-center text-slate-500">Loading charts...</div>
              )}
            </div>
          </motion.div>

          <motion.div 
            variants={itemVariants}
            className={cn(
              "p-6 rounded-3xl bg-slate-950/40 border border-slate-800/80 space-y-4 shadow-sm glass-panel",
              theme === "light" && "bg-white border-slate-200"
            )}
          >
            <h3 className="text-xs font-bold tracking-wider font-mono uppercase text-slate-400">
              Emergency Logistics Brief
            </h3>
            
            <p className="text-[11px] text-slate-400 leading-relaxed font-semibold">
              Logistic dispatches are dynamically optimized using linear programming modules computed on server start. Rerouting updates are synchronized via low-bandwidth satellite links every 60 seconds.
            </p>
            
            <div className="p-4 rounded-2xl bg-slate-950/60 border border-slate-850/80 flex gap-2.5 font-mono text-[9px] text-slate-400">
              <AlertTriangle className="w-4 h-4 text-cyan-400 shrink-0" />
              <span>
                Standard response latency is 14 minutes. High flood indices in Ward 4 may increase travel times in Sector 4 by 8 minutes.
              </span>
            </div>
          </motion.div>
        </div>
      )}
    </motion.div>
  );
}
