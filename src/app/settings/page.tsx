"use client";

import React, { useState } from "react";
import { useApp } from "@/context/AppContext";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { 
  Settings as SettingsIcon,
  Cloud,
  Database,
  Bell,
  Cpu,
  Save,
  CheckCircle,
  Key,
  Shield,
  Activity
} from "lucide-react";

export default function SettingsPage() {
  const { theme, settings, updateSettings } = useApp();
  
  // Local state for forms
  const [geminiModel, setGeminiModel] = useState(settings.geminiModel);
  const [anomalyThreshold, setAnomalyThreshold] = useState(settings.anomalyThreshold);
  const [alertEmail, setAlertEmail] = useState(settings.alertEmail);
  const [alertSMS, setAlertSMS] = useState(settings.alertSMS);
  const [refreshInterval, setRefreshInterval] = useState(settings.refreshInterval);
  const [visionEnabled, setVisionEnabled] = useState(settings.visionEnabled);
  
  // GCP Fields
  const [vertexProject, setVertexProject] = useState(settings.vertexProject);
  const [googleMapsApiKey, setGoogleMapsApiKey] = useState(settings.googleMapsApiKey);
  const [bigqueryDataset, setBigqueryDataset] = useState("civicmind_telemetry_prod");
  const [gcsBucket, setGcsBucket] = useState("gs://civicmind-assets-apac");
  const [adkEndpoint, setAdkEndpoint] = useState("https://vertex-adk-relays-apac-1.run.app");

  const [isSaved, setIsSaved] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateSettings({
      geminiModel,
      anomalyThreshold,
      alertEmail,
      alertSMS,
      refreshInterval,
      visionEnabled,
      vertexProject,
      googleMapsApiKey
    });
    
    setIsSaved(true);
    setTimeout(() => {
      setIsSaved(false);
    }, 4000);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05
      }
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
            System Configurations
          </h1>
          <p className="text-slate-400 dark:text-slate-400 light:text-slate-650 text-xs mt-1 font-medium">
            Configure agent models, alert trigger thresholds, and Google Cloud platform connectors.
          </p>
        </div>
      </div>

      <form onSubmit={handleSave} className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Left Columns: Platform Configurations */}
        <div className="xl:col-span-2 space-y-6">
          {/* Success Banner */}
          {isSaved && (
            <motion.div 
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-450 text-[10px] flex gap-2.5 items-center font-mono uppercase font-bold"
            >
              <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0 animate-bounce" />
              <span>Configurations compiled and synchronized successfully across all cluster nodes!</span>
            </motion.div>
          )}

          {/* Core Agent Tuning */}
          <motion.div 
            variants={itemVariants}
            className={cn(
              "p-6 rounded-3xl bg-slate-950/40 border border-slate-800/80 space-y-5 shadow-sm glass-panel",
              theme === "light" && "bg-white border-slate-200"
            )}
          >
            <div className="flex items-center gap-2 border-b border-slate-800/40 pb-3.5">
              <Cpu className="w-4.5 h-4.5 text-cyan-400" />
              <h3 className={cn(
                "text-xs font-bold font-mono tracking-wider uppercase text-slate-350",
                theme === "light" && "text-slate-800"
              )}>
                AI Agent Model Selection
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-mono">
              <div className="space-y-1.5">
                <label className="text-[9px] text-slate-500 font-bold uppercase tracking-wide">Primary Decider Model</label>
                <select
                  value={geminiModel}
                  onChange={(e) => setGeminiModel(e.target.value)}
                  className={cn(
                    "w-full h-10 px-3.5 rounded-xl bg-slate-950/60 border border-slate-850 focus:outline-none focus:border-cyan-500 font-semibold cursor-pointer",
                    theme === "light" && "bg-slate-50 border-slate-200 text-slate-800 focus:border-cyan-600"
                  )}
                >
                  <option value="gemini-2.5-pro-experimental">Gemini 2.5 Pro (Analytical)</option>
                  <option value="gemini-2.5-flash">Gemini 2.5 Flash (Latency)</option>
                  <option value="gemini-2.0-flash-thinking-exp">Gemini 2.0 (Thinking)</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="text-[9px] text-slate-500 font-bold uppercase tracking-wide">Model Temperature</label>
                <input
                  type="text"
                  defaultValue="0.20"
                  className={cn(
                    "w-full h-10 px-3.5 rounded-xl bg-slate-950/60 border border-slate-850 focus:outline-none focus:border-cyan-500 font-semibold",
                    theme === "light" && "bg-slate-50 border-slate-200 text-slate-850 focus:border-cyan-600"
                  )}
                />
              </div>

              <div className="col-span-1 md:col-span-2 space-y-2.5 pt-2">
                <div className="flex justify-between text-[9px] font-bold uppercase text-slate-500 tracking-wide">
                  <span>Anomaly Dispatch Threshold</span>
                  <span className="text-cyan-400 font-extrabold">{anomalyThreshold}% Risk Scale</span>
                </div>
                <input
                  type="range"
                  min="50"
                  max="95"
                  value={anomalyThreshold}
                  onChange={(e) => setAnomalyThreshold(Number(e.target.value))}
                  className="w-full h-1.5 bg-slate-950 rounded-lg appearance-none cursor-pointer accent-cyan-500"
                />
                <span className="text-[10px] text-slate-500 block leading-relaxed font-semibold">
                  System dispatches high-priority alert to responders automatically when prediction models output scores exceeding this value.
                </span>
              </div>
            </div>
          </motion.div>

          {/* Alerts & Subscriptions */}
          <motion.div 
            variants={itemVariants}
            className={cn(
              "p-6 rounded-3xl bg-slate-950/40 border border-slate-800/80 space-y-5 shadow-sm glass-panel",
              theme === "light" && "bg-white border-slate-200"
            )}
          >
            <div className="flex items-center gap-2 border-b border-slate-800/40 pb-3.5">
              <Bell className="w-4.5 h-4.5 text-cyan-400" />
              <h3 className={cn(
                "text-xs font-bold font-mono tracking-wider uppercase text-slate-350",
                theme === "light" && "text-slate-800"
              )}>
                SMS & Email Dispatch Parameters
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-mono">
              <div className="space-y-1.5">
                <label className="text-[9px] text-slate-500 font-bold uppercase tracking-wide">Dispatch Coordinator Email</label>
                <input
                  type="email"
                  value={alertEmail}
                  onChange={(e) => setAlertEmail(e.target.value)}
                  className={cn(
                    "w-full h-10 px-3.5 rounded-xl bg-slate-950/60 border border-slate-850 focus:outline-none focus:border-cyan-500 font-semibold",
                    theme === "light" && "bg-slate-50 border-slate-200 text-slate-850 focus:border-cyan-600"
                  )}
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[9px] text-slate-500 font-bold uppercase tracking-wide">Coordinator SMS Relay</label>
                <input
                  type="text"
                  value={alertSMS}
                  onChange={(e) => setAlertSMS(e.target.value)}
                  className={cn(
                    "w-full h-10 px-3.5 rounded-xl bg-slate-950/60 border border-slate-850 focus:outline-none focus:border-cyan-500 font-semibold",
                    theme === "light" && "bg-slate-50 border-slate-200 text-slate-850 focus:border-cyan-600"
                  )}
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[9px] text-slate-500 font-bold uppercase tracking-wide">IoT Live Sync Frequency (sec)</label>
                <input
                  type="number"
                  value={refreshInterval}
                  onChange={(e) => setRefreshInterval(Number(e.target.value))}
                  className={cn(
                    "w-full h-10 px-3.5 rounded-xl bg-slate-950/60 border border-slate-850 focus:outline-none focus:border-cyan-500 font-semibold",
                    theme === "light" && "bg-slate-50 border-slate-200 text-slate-850 focus:border-cyan-600"
                  )}
                />
              </div>

              {/* Custom Animated Switch */}
              <div className={cn(
                "flex items-center justify-between p-3.5 bg-slate-950/50 border border-slate-850 rounded-xl",
                theme === "light" && "bg-slate-50 border-slate-150"
              )}>
                <div className="flex flex-col gap-0.5 select-none pr-2">
                  <span className={cn(
                    "text-[10px] font-bold text-slate-300",
                    theme === "light" && "text-slate-800"
                  )}>Satellite Image Inspection</span>
                  <span className="text-[8px] text-slate-500 font-bold">Deploy Vision Agent on satellite scans</span>
                </div>
                
                {/* Modern Switch */}
                <button
                  type="button"
                  onClick={() => setVisionEnabled(!visionEnabled)}
                  className={cn(
                    "relative inline-flex h-5.5 w-10 shrink-0 cursor-pointer rounded-full border border-transparent transition-colors duration-200 ease-in-out focus:outline-none",
                    visionEnabled ? "bg-cyan-500" : "bg-slate-800"
                  )}
                >
                  <span
                    className={cn(
                      "pointer-events-none inline-block h-4.5 w-4.5 transform rounded-full bg-white shadow transition duration-200 ease-in-out",
                      visionEnabled ? "translate-x-4.5" : "translate-x-0"
                    )}
                  />
                </button>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Right Column: Google Cloud Platform Connectors */}
        <div className="space-y-6">
          <motion.div 
            variants={itemVariants}
            className={cn(
              "p-6 rounded-3xl bg-slate-950/40 border border-slate-800/80 space-y-5 shadow-sm glass-panel",
              theme === "light" && "bg-white border-slate-200"
            )}
          >
            <div className="flex items-center gap-2 border-b border-slate-800/40 pb-3.5">
              <Cloud className="w-4.5 h-4.5 text-cyan-400" />
              <h3 className={cn(
                "text-xs font-bold font-mono tracking-wider uppercase text-slate-350",
                theme === "light" && "text-slate-800"
              )}>
                Google Cloud Connectors
              </h3>
            </div>

            <p className="text-[10px] text-slate-450 leading-relaxed font-mono font-semibold">
              Provide target endpoints to connect this MVP to live GCP infrastructure (Gemini, BigQuery & Cloud Run).
            </p>

            <div className="space-y-3.5 text-xs font-mono">
              <div className="space-y-1.5">
                <label className="text-[9px] text-slate-500 font-bold uppercase tracking-wide">GCP Project ID</label>
                <input
                  type="text"
                  value={vertexProject}
                  onChange={(e) => setVertexProject(e.target.value)}
                  className={cn(
                    "w-full h-9 px-3 rounded-xl bg-slate-950/60 border border-slate-850 focus:outline-none focus:border-cyan-500 text-[11px] font-semibold",
                    theme === "light" && "bg-slate-50 border-slate-200 text-slate-850 focus:border-cyan-600"
                  )}
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[9px] text-slate-500 font-bold uppercase tracking-wide">Google Maps Web API Key</label>
                <div className="relative flex items-center">
                  <Key className="w-3.5 h-3.5 text-slate-500 absolute left-3" />
                  <input
                    type="password"
                    value={googleMapsApiKey}
                    onChange={(e) => setGoogleMapsApiKey(e.target.value)}
                    className={cn(
                      "w-full h-9 pl-9 pr-3 rounded-xl bg-slate-950/60 border border-slate-850 focus:outline-none focus:border-cyan-500 text-[11px] font-semibold",
                      theme === "light" && "bg-slate-50 border-slate-200 text-slate-850 focus:border-cyan-600"
                    )}
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-[9px] text-slate-500 font-bold uppercase tracking-wide">BigQuery dataset</label>
                <div className="relative flex items-center">
                  <Database className="w-3.5 h-3.5 text-slate-500 absolute left-3" />
                  <input
                    type="text"
                    value={bigqueryDataset}
                    onChange={(e) => setBigqueryDataset(e.target.value)}
                    className={cn(
                      "w-full h-9 pl-9 pr-3 rounded-xl bg-slate-950/60 border border-slate-850 focus:outline-none focus:border-cyan-500 text-[11px] font-semibold",
                      theme === "light" && "bg-slate-50 border-slate-200 text-slate-850 focus:border-cyan-600"
                    )}
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-[9px] text-slate-500 font-bold uppercase tracking-wide">Cloud Storage Bucket</label>
                <input
                  type="text"
                  value={gcsBucket}
                  onChange={(e) => setGcsBucket(e.target.value)}
                  className={cn(
                    "w-full h-9 px-3 rounded-xl bg-slate-950/60 border border-slate-850 focus:outline-none focus:border-cyan-500 text-[11px] font-semibold",
                    theme === "light" && "bg-slate-50 border-slate-200 text-slate-850 focus:border-cyan-600"
                  )}
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[9px] text-slate-500 font-bold uppercase tracking-wide">Agent Dev Kit (ADK) relay</label>
                <input
                  type="text"
                  value={adkEndpoint}
                  onChange={(e) => setAdkEndpoint(e.target.value)}
                  className={cn(
                    "w-full h-9 px-3 rounded-xl bg-slate-950/60 border border-slate-850 focus:outline-none focus:border-cyan-500 text-[11px] font-semibold",
                    theme === "light" && "bg-slate-50 border-slate-200 text-slate-850 focus:border-cyan-600"
                  )}
                />
              </div>

              {/* Status indicators */}
              <div className="p-3 bg-slate-950/60 border border-slate-850 rounded-xl space-y-2 text-[9px] font-mono font-bold">
                <div className="flex justify-between items-center text-slate-500">
                  <span>Cloud Run Status:</span>
                  <span className="text-emerald-400 font-bold uppercase flex items-center gap-1">
                    <Shield className="w-3 h-3" /> Ready
                  </span>
                </div>
                <div className="flex justify-between items-center text-slate-500">
                  <span>Vertex AI Node Relay:</span>
                  <span className="text-emerald-400 font-bold uppercase flex items-center gap-1">
                    <Activity className="w-3 h-3" /> Connected
                  </span>
                </div>
              </div>
            </div>

            {/* Save Button */}
            <button
              type="submit"
              className={cn(
                "w-full h-11 px-4 rounded-xl bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-bold text-xs flex items-center justify-center gap-2 transition-all cursor-pointer shadow-md select-none border border-cyan-500/10",
                theme === "light" && "bg-cyan-700 hover:bg-cyan-600"
              )}
            >
              <Save className="w-4 h-4" />
              <span>Save Configurations</span>
            </button>
          </motion.div>
        </div>
      </form>
    </motion.div>
  );
}
