"use client";

import React, { useEffect, useState } from "react";
import { useApp } from "@/context/AppContext";
import InteractiveMap from "@/components/InteractiveMap";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { 
  AlertTriangle, 
  TrendingUp, 
  TrendingDown, 
  Trash2, 
  Car, 
  Activity, 
  Zap, 
  ArrowRight, 
  CheckCircle,
  Lightbulb,
  BrainCircuit,
  Info
} from "lucide-react";

function AnimatedValue({ value }: { value: string | number }) {
  const numStr = String(value).match(/\d+/)?.[0];
  const num = numStr ? parseInt(numStr) : null;
  const suffix = numStr ? String(value).split(numStr)[1] || "" : "";
  const prefix = numStr ? String(value).split(numStr)[0] || "" : "";
  
  const [count, setCount] = useState(0);
  
  useEffect(() => {
    if (num === null) return;
    let start = 0;
    const duration = 300;
    const steps = 15;
    const stepTime = duration / steps;
    const increment = num / steps;
    
    const timer = setInterval(() => {
      start += increment;
      if (start >= num) {
        clearInterval(timer);
        setCount(num);
      } else {
        setCount(Math.floor(start));
      }
    }, stepTime);
    
    return () => clearInterval(timer);
  }, [num]);
  
  if (num === null) return <span>{value}</span>;
  return <span>{prefix}{count}{suffix}</span>;
}

export default function Dashboard() {
  const { kpis, alerts, insights, markAlertAsRead, theme } = useApp();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const getKPIIcon = (id: string) => {
    switch (id) {
      case "active-alerts":
        return <AlertTriangle className="w-4 h-4 text-rose-450" />;
      case "flood-risk":
        return <Activity className="w-4 h-4 text-cyan-400" />;
      case "waste-index":
        return <Trash2 className="w-4 h-4 text-amber-500" />;
      case "traffic-status":
        return <Car className="w-4 h-4 text-blue-400" />;
      case "healthcare-alerts":
        return <Activity className="w-4 h-4 text-emerald-400" />;
      case "energy-usage":
        return <Zap className="w-4 h-4 text-yellow-400" />;
      default:
        return <Info className="w-4 h-4 text-slate-400" />;
    }
  };

  const getKPIBadgeStyle = (status: string) => {
    if (status === "critical") return "bg-rose-500/10 text-rose-455 border-rose-500/20";
    if (status === "warning") return "bg-amber-500/10 text-amber-455 border-amber-500/20";
    if (status === "success") return "bg-emerald-500/10 text-emerald-455 border-emerald-500/20";
    return "bg-slate-500/10 text-slate-400 border-slate-500/20";
  };

  const unreadAlertsCount = alerts.filter(a => !a.read).length;

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.04, delayChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 12 },
    show: { opacity: 1, y: 0, transition: { type: "spring" as const, stiffness: 280, damping: 26 } }
  };

  if (!mounted) return null;

  return (
    <motion.div 
      variants={containerVariants}
      initial="hidden"
      animate="show"
      className="space-y-10"
    >
      {/* Header and status info */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight bg-gradient-to-r from-white via-slate-200 to-slate-450 dark:from-white dark:via-slate-200 dark:to-slate-450 bg-clip-text text-transparent">
            System Dashboard
          </h1>
          <p className="text-slate-500 text-xs mt-1 font-semibold">
            Real-time municipal telemetry aggregator, multi-agent forecast matrix, and operations dispatch logs.
          </p>
        </div>
        
        {/* Overall System Health Status (Minimal & elegant) */}
        <div className={cn(
          "flex items-center gap-3 px-4 py-2 rounded-2xl bg-slate-950/20 border border-slate-900/30 backdrop-blur-md",
          theme === "light" && "bg-white border-slate-200"
        )}>
          <span className="relative flex h-2 w-2">
            <span className={cn(
              "animate-ping absolute inline-flex h-full w-full rounded-full opacity-75",
              unreadAlertsCount > 0 ? "bg-rose-400" : "bg-emerald-400"
            )}></span>
            <span className={cn(
              "relative inline-flex rounded-full h-2 w-2",
              unreadAlertsCount > 0 ? "bg-rose-500" : "bg-emerald-500"
            )}></span>
          </span>
          <div className="text-left font-mono">
            <span className="text-[9px] font-bold tracking-wider text-slate-400 uppercase">
              {unreadAlertsCount > 0 ? "OPERATIONAL CAUTION" : "SYSTEM NOMINAL"}
            </span>
          </div>
        </div>
      </div>

      {/* KPI Grid: Clean, minimal cards with no heavy borders or gradients */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {kpis.slice(0, 4).map((kpi) => {
          const isUp = kpi.trend === "up";
          return (
            <motion.div
              key={kpi.id}
              variants={itemVariants}
              whileHover={{ y: -3, scale: 1.005 }}
              className={cn(
                "p-5 rounded-[22px] bg-slate-955/20 border border-slate-900/30 flex flex-col justify-between transition-all hover:bg-slate-900/10 shadow-none group",
                theme === "light" && "bg-white border-slate-200 shadow-sm hover:border-slate-300"
              )}
            >
              {/* Header */}
              <div className="flex items-center justify-between mb-4 select-none">
                <span className="text-[9px] text-slate-500 font-mono tracking-wider font-bold uppercase">
                  {kpi.name}
                </span>
                <div className={cn(
                  "w-7.5 h-7.5 rounded-lg bg-slate-900/40 flex items-center justify-center border border-transparent",
                  theme === "light" && "bg-slate-50 border-slate-100"
                )}>
                  {getKPIIcon(kpi.id)}
                </div>
              </div>
              
              {/* Numeric Value & Trend */}
              <div className="flex items-end justify-between">
                <div className="space-y-1">
                  <span className={cn(
                    "text-2xl font-extrabold text-slate-200 leading-none tracking-tight",
                    theme === "light" && "text-slate-800"
                  )}>
                    <AnimatedValue value={kpi.value} />
                  </span>
                  
                  <div className="flex items-center gap-1.5 pt-1">
                    <span className={cn(
                      "text-[8px] px-1.5 py-0.5 rounded font-mono font-bold uppercase border",
                      getKPIBadgeStyle(kpi.status)
                    )}>
                      {kpi.change}
                    </span>
                    {isUp ? (
                      <TrendingUp className="w-3 h-3 text-rose-500 shrink-0" />
                    ) : kpi.trend === "down" ? (
                      <TrendingDown className="w-3 h-3 text-emerald-500 shrink-0" />
                    ) : null}
                  </div>
                </div>

                {/* Minimal Sparkline graph */}
                <svg className="w-14 h-7 text-cyan-500/40 group-hover:text-cyan-405 transition-colors shrink-0" viewBox="0 0 60 20" fill="none">
                  <path 
                    d={isUp ? "M0,15 Q15,5 30,12 T60,2" : "M0,2 Q15,15 30,8 T60,18"} 
                    stroke="currentColor" 
                    strokeWidth="1.5" 
                    strokeLinecap="round"
                    className="transition-all duration-300"
                  />
                </svg>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Map & Live Insights Panel Split */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8 pt-2">
        
        {/* SVG Interactive Map */}
        <div className="xl:col-span-2 space-y-3">
          <div className="flex justify-between items-center px-1">
            <span className="text-[10px] font-bold flex items-center gap-2 font-mono tracking-wider uppercase text-slate-500">
              <BrainCircuit className="w-3.5 h-3.5 text-cyan-400" />
              TELEMETRY BROADCAST MAP
            </span>
            <span className="text-[9px] text-slate-500 font-mono font-bold uppercase">
              Wards 1, 4, 7, 9 & 12
            </span>
          </div>
          <InteractiveMap />
        </div>

        {/* Insights Panel */}
        <div className="flex flex-col space-y-3">
          <div className="flex justify-between items-center px-1">
            <span className="text-[10px] font-bold flex items-center gap-2 font-mono tracking-wider uppercase text-slate-500">
              <Lightbulb className="w-3.5 h-3.5 text-amber-500" />
              ACTIVE DECISION INSIGHTS
            </span>
            <span className="text-[9px] text-slate-500 font-mono font-bold">
              SYS NOMINAL
            </span>
          </div>

          <div className={cn(
            "flex-1 rounded-[24px] bg-slate-950/20 border border-slate-900/40 p-5 overflow-y-auto space-y-4 max-h-[460px] md:max-h-[500px] glass-panel shadow-none",
            theme === "light" && "bg-white border-slate-200 shadow-sm"
          )}>
            {insights.map((insight) => (
              <div
                key={insight.id}
                className={cn(
                  "p-4.5 rounded-2xl bg-slate-900/20 border border-slate-900/40 flex flex-col gap-2 hover:bg-slate-900/10 transition-all duration-200",
                  theme === "light" && "bg-slate-50 border-slate-150"
                )}
              >
                <div className="flex justify-between items-start">
                  <span className="text-[8px] font-bold font-mono tracking-wider uppercase text-cyan-400 bg-cyan-950/20 px-1.5 py-0.5 rounded">
                    {insight.title}
                  </span>
                  <span className={cn(
                    "text-[8px] px-1.5 py-0.5 rounded font-mono font-bold uppercase border",
                    insight.impact === "High Impact" 
                      ? "bg-rose-500/10 text-rose-455 border-rose-500/15" 
                      : insight.impact === "Medium Impact"
                      ? "bg-amber-500/10 text-amber-455 border-amber-500/15"
                      : "bg-blue-500/10 text-blue-455 border-blue-500/15"
                  )}>
                    {insight.impact}
                  </span>
                </div>
                
                <p className="text-xs text-slate-300 dark:text-slate-350 leading-relaxed font-semibold">
                  "{insight.text}"
                </p>
                
                <div className="flex items-center justify-between mt-1 pt-2 border-t border-slate-900/30 text-[8px] text-slate-550 font-mono">
                  <span>{insight.category} telemetry feed</span>
                  <span>{insight.timestamp}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Alert logs table */}
      <div className={cn(
        "p-6 rounded-[24px] bg-slate-950/20 border border-slate-900/40 glass-panel shadow-none",
        theme === "light" && "bg-white border-slate-200 shadow-sm"
      )}>
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-[10px] font-bold tracking-wider font-mono uppercase text-slate-550">
              Operations Dispatch Logs
            </h3>
            <p className="text-[10px] text-slate-500 mt-1 font-semibold">Audit trace of current sensor logs requiring sign-off.</p>
          </div>
          
          <span className="text-[9px] text-slate-500 font-mono font-bold">
            {alerts.length} LOGS
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs font-mono select-none">
            <thead>
              <tr className="border-b border-slate-900/30 text-slate-550 font-bold uppercase tracking-wider text-[9px]">
                <th className="pb-3 pl-2">PRIORITY</th>
                <th className="pb-3">CATEGORY</th>
                <th className="pb-3">LOCATION</th>
                <th className="pb-3">LOG BRIEF</th>
                <th className="pb-3">TIMESTAMP</th>
                <th className="pb-3 text-right pr-2">STATUS</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-900/10 dark:divide-slate-900/10 light:divide-slate-200/50">
              {alerts.slice(0, 5).map((alert) => (
                <tr 
                  key={alert.id} 
                  className={cn(
                    "hover:bg-slate-900/10 transition-colors",
                    !alert.read && "bg-slate-950/10 dark:bg-slate-950/10",
                    !alert.read && theme === "light" && "bg-slate-50/50"
                  )}
                >
                  <td className="py-3.5 pl-2 font-bold uppercase">
                    <span className={cn(
                      "px-1.5 py-0.5 rounded text-[8px] font-mono border",
                      alert.priority === "high"
                        ? "bg-rose-500/10 text-rose-455 border-rose-500/20"
                        : alert.priority === "medium"
                        ? "bg-amber-500/10 text-amber-455 border-amber-500/20"
                        : "bg-blue-500/10 text-blue-455 border-blue-500/20"
                    )}>
                      {alert.priority}
                    </span>
                  </td>
                  <td className="py-3.5 font-bold uppercase text-[9px] text-cyan-400">
                    {alert.category}
                  </td>
                  <td className="py-3.5 font-bold text-slate-350 dark:text-slate-350 light:text-slate-700">
                    {alert.ward}
                  </td>
                  <td className="py-3.5 pr-4 text-slate-400 max-w-xs truncate font-medium">
                    {alert.message}
                  </td>
                  <td className="py-3.5 text-slate-550">
                    {alert.timestamp}
                  </td>
                  <td className="py-3.5 text-right pr-2">
                    {alert.read ? (
                      <span className="inline-flex items-center gap-1 text-[9px] font-bold text-emerald-450 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded-full">
                        <CheckCircle className="w-2.5 h-2.5" />
                        <span>Resolved</span>
                      </span>
                    ) : (
                      <button
                        onClick={() => markAlertAsRead(alert.id)}
                        className="inline-flex items-center gap-1 text-[9px] font-bold text-cyan-405 bg-cyan-500/10 border border-cyan-500/20 px-2 py-0.5 rounded-full hover:bg-cyan-500 hover:text-white transition-all cursor-pointer"
                      >
                        <span>Acknowledge</span>
                        <ArrowRight className="w-2.5 h-2.5" />
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </motion.div>
  );
}
