"use client";

import React, { useState, useRef, useEffect } from "react";
import { useApp } from "@/context/AppContext";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Bell, 
  Check, 
  Trash2, 
  AlertTriangle, 
  Info, 
  Droplet, 
  Trash, 
  Car, 
  Activity as HealthIcon, 
  Zap 
} from "lucide-react";

export default function NotificationCenter() {
  const [isOpen, setIsOpen] = useState(false);
  const { alerts, markAlertAsRead, clearAlerts, theme } = useApp();
  const dropdownRef = useRef<HTMLDivElement>(null);

  const unreadCount = alerts.filter(a => !a.read).length;

  useEffect(() => {
    if (!isOpen) return;

    const handleOutsideClick = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "flood":
        return <Droplet className="w-4 h-4 text-cyan-400" />;
      case "waste":
        return <Trash className="w-4 h-4 text-amber-500" />;
      case "traffic":
        return <Car className="w-4 h-4 text-blue-400" />;
      case "health":
        return <HealthIcon className="w-4 h-4 text-emerald-400" />;
      case "energy":
        return <Zap className="w-4 h-4 text-yellow-400" />;
      default:
        return <Info className="w-4 h-4 text-slate-400" />;
    }
  };

  const getPriorityBadgeClass = (priority: string) => {
    switch (priority) {
      case "high":
        return "bg-rose-500/10 text-rose-450 border border-rose-500/20";
      case "medium":
        return "bg-amber-500/10 text-amber-450 border border-amber-500/20";
      case "low":
        return "bg-blue-500/10 text-blue-450 border border-blue-500/20";
      default:
        return "bg-slate-500/10 text-slate-405 border border-slate-500/20";
    }
  };

  return (
    <div ref={dropdownRef} className="relative">
      {/* Bell Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          "relative p-2.5 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800/50 transition-all duration-200 focus:outline-none focus:ring-1 focus:ring-cyan-500/30 cursor-pointer",
          theme === "light" && "text-slate-655 hover:text-slate-900 hover:bg-slate-100",
          isOpen && "bg-slate-800/80 text-white"
        )}
      >
        <Bell className="w-4.5 h-4.5" />
        {unreadCount > 0 && (
          <span className="absolute top-1.5 right-1.5 w-4 h-4 rounded-md bg-gradient-to-r from-rose-500 to-red-650 text-[8px] font-mono font-bold text-white flex items-center justify-center ring-2 ring-slate-950">
            {unreadCount}
          </span>
        )}
      </button>

      {/* Dropdown Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.96 }}
            transition={{ duration: 0.16, ease: "easeOut" }}
            className={cn(
              "absolute right-0 mt-3.5 w-96 rounded-2xl bg-slate-950/95 border border-slate-800/80 shadow-[0_12px_40px_rgba(0,0,0,0.6)] z-50 overflow-hidden flex flex-col max-h-[480px] glass-panel",
              theme === "light" && "bg-white border-slate-200 shadow-[0_12px_40px_rgba(0,0,0,0.15)] text-slate-800"
            )}
          >
            {/* Header */}
            <div className={cn(
              "px-4 py-3 border-b border-slate-800/40 flex items-center justify-between bg-slate-950/60",
              theme === "light" && "border-slate-200 bg-slate-50"
            )}>
              <div className="flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-cyan-400 animate-pulse" />
                <span className="font-bold text-xs font-mono tracking-wider text-slate-350">ALERTS CENTER</span>
                {unreadCount > 0 && (
                  <span className="px-1.5 py-0.5 text-[8px] font-extrabold bg-cyan-950 text-cyan-405 border border-cyan-800/40 rounded font-mono">
                    {unreadCount} NEW
                  </span>
                )}
              </div>
              
              {alerts.length > 0 && (
                <button
                  onClick={clearAlerts}
                  className="flex items-center gap-1 text-slate-500 hover:text-rose-400 text-[10px] font-bold transition-colors cursor-pointer"
                >
                  <Trash2 className="w-3 h-3" />
                  <span>Clear All</span>
                </button>
              )}
            </div>

            {/* List */}
            <div className="flex-1 overflow-y-auto divide-y divide-slate-800/20 dark:divide-slate-800/20 light:divide-slate-100">
              {alerts.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-12 px-4 text-center">
                  <div className="w-10 h-10 rounded-xl bg-slate-900/60 border border-slate-850 flex items-center justify-center text-slate-605 mb-3">
                    <Bell className="w-5 h-5" />
                  </div>
                  <p className="text-xs text-slate-400 font-bold">No active alerts</p>
                  <p className="text-[9px] text-slate-500 mt-0.5">Live sensors reporting nominal metrics.</p>
                </div>
              ) : (
                alerts.map((alert) => (
                  <div 
                    key={alert.id} 
                    onClick={() => {
                      if (!alert.read) {
                        markAlertAsRead(alert.id);
                      }
                      setIsOpen(false);
                    }}
                    className={cn(
                      "p-4 transition-all hover:bg-slate-900/30 flex gap-3 relative group cursor-pointer",
                      !alert.read && "bg-slate-950/30 font-medium dark:bg-slate-950/30",
                      !alert.read && theme === "light" && "bg-slate-50/40"
                    )}
                  >
                    {/* Read status light */}
                    {!alert.read && (
                      <span className="absolute left-2.5 top-5 w-1.5 h-1.5 rounded-full bg-cyan-400" />
                    )}

                    {/* Icon */}
                    <div className={cn(
                      "w-8 h-8 rounded-xl bg-slate-900/50 flex items-center justify-center shrink-0 mt-0.5 border border-slate-800/30",
                      theme === "light" && "bg-slate-100 border-slate-200"
                    )}>
                      {getCategoryIcon(alert.category)}
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2 mb-1">
                        <span className={cn(
                          "text-[8px] px-1.5 py-0.5 rounded font-mono uppercase font-bold",
                          getPriorityBadgeClass(alert.priority)
                        )}>
                          {alert.priority}
                        </span>
                        <span className="text-[8px] text-slate-500 font-mono font-bold">
                          {alert.timestamp}
                        </span>
                      </div>
                      
                      <h4 className={cn(
                        "text-xs font-bold text-slate-250 leading-snug mb-0.5",
                        theme === "light" && "text-slate-800"
                      )}>
                        {alert.title}
                      </h4>
                      
                      <p className="text-[10px] text-slate-400 line-clamp-2 leading-relaxed">
                        {alert.message}
                      </p>
                      
                      <div className="flex items-center gap-1.5 mt-2 text-[9px] text-cyan-400/70 font-mono">
                        <span className="w-1 h-1 rounded-full bg-cyan-500/50" />
                        <span>{alert.ward}</span>
                      </div>
                    </div>

                    {/* Action Mark Read */}
                    {!alert.read && (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          markAlertAsRead(alert.id);
                          setIsOpen(false);
                        }}
                        className={cn(
                          "opacity-0 group-hover:opacity-100 absolute right-4 bottom-4 p-1 rounded-lg bg-slate-900/80 text-slate-450 hover:text-white hover:bg-slate-850 transition-all border border-slate-800 cursor-pointer",
                          theme === "light" && "bg-slate-100 border-slate-200 text-slate-600 hover:text-slate-900"
                        )}
                        title="Mark as read"
                      >
                        <Check className="w-3 h-3" />
                      </button>
                    )}
                  </div>
                ))
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
