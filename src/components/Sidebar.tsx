"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useApp } from "@/context/AppContext";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { 
  LayoutDashboard, 
  MessageSquare, 
  BarChart3, 
  Settings as SettingsIcon,
  Activity,
  Terminal
} from "lucide-react";

interface SidebarProps {
  className?: string;
  onClose?: () => void;
}

export default function Sidebar({ className, onClose }: SidebarProps) {
  const pathname = usePathname();
  const { isQueryRunning, activeAgentId, theme } = useApp();

  const navigation = [
    { name: "Dashboard", href: "/", icon: LayoutDashboard },
    { name: "AI Assistant", href: "/ai-assistant", icon: MessageSquare, badge: isQueryRunning ? "Running" : null },
    { name: "Analytics", href: "/analytics", icon: BarChart3 },
    { name: "Settings", href: "/settings", icon: SettingsIcon },
  ];

  return (
    <div className={cn(
      "flex flex-col h-[calc(100vh-2rem)] my-4 ml-4 w-64 select-none shrink-0 transition-all duration-300 rounded-3xl border border-slate-800/80 bg-slate-950/40 backdrop-blur-md glass-panel",
      theme === "light" && "bg-white/80 border-slate-200 text-slate-800",
      className
    )}>
      {/* Brand Header */}
      <div className="flex items-center gap-3 px-6 h-20 border-b border-slate-800/40 dark:border-slate-800/40 light:border-slate-200">
        <div className="flex items-center justify-center w-9 h-9 rounded-xl bg-gradient-to-tr from-cyan-500 via-blue-600 to-purple-600 shadow-[0_0_20px_rgba(6,182,212,0.35)]">
          <Activity className="w-5 h-5 text-white animate-pulse" />
        </div>
        <div className="flex flex-col">
          <span className="font-extrabold text-sm tracking-tight text-white dark:text-white light:text-slate-900 bg-gradient-to-r from-white via-slate-100 to-slate-400 bg-clip-text text-transparent">
            CivicMind AI
          </span>
          <span className="text-[9px] text-cyan-400 font-mono tracking-widest uppercase mt-0.5 font-bold">
            OS Command HQ
          </span>
        </div>
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 px-4 py-8 space-y-2 overflow-y-auto">
        {navigation.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;
          
          return (
            <Link
              key={item.name}
              href={item.href}
              onClick={onClose}
              className="relative group flex items-center justify-between px-4 py-3 rounded-xl text-xs font-semibold transition-all duration-200 outline-none"
            >
              {/* Framer Motion Layout active indicator */}
              {isActive && (
                <motion.div
                  layoutId="activeSidebarIndicator"
                  className={cn(
                    "absolute inset-0 bg-gradient-to-r from-cyan-500/10 to-purple-500/10 border-l-2 border-cyan-500 rounded-xl",
                    theme === "light" && "from-cyan-500/5 to-blue-500/5 border-cyan-600 bg-slate-100/50"
                  )}
                  transition={{ type: "spring", stiffness: 350, damping: 28 }}
                />
              )}

              <div className="relative z-10 flex items-center gap-3">
                <Icon className={cn(
                  "w-4.5 h-4.5 transition-transform duration-200 group-hover:scale-110",
                  isActive ? "text-cyan-400" : "text-slate-400 group-hover:text-slate-200"
                )} />
                <span className={cn(
                  isActive ? "text-cyan-400" : "text-slate-400 group-hover:text-slate-200"
                )}>{item.name}</span>
              </div>
              
              {item.badge && (
                <span className={cn(
                  "relative z-10 px-2 py-0.5 text-[9px] font-bold font-mono rounded-md uppercase tracking-wider",
                  item.name === "AI Assistant" 
                    ? "bg-amber-500/10 text-amber-400 border border-amber-500/20 animate-pulse" 
                    : "bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 animate-pulse"
                )}>
                  {item.badge}
                </span>
              )}
            </Link>
          );
        })}
      </nav>

      {/* Developer Banner */}
      <div className={cn(
        "p-4 border-t border-slate-800/40 bg-slate-950/20 text-[10px] font-mono rounded-b-3xl",
        theme === "light" && "border-slate-200 bg-slate-50 text-slate-650"
      )}>
        <div className="flex items-center gap-2 mb-2.5 text-slate-500 font-bold">
          <Terminal className="w-3.5 h-3.5 text-slate-400" />
          <span>SYS ARCHITECTURE Nominal</span>
        </div>
        <div className="space-y-1.5 text-slate-400">
          <div className="flex justify-between">
            <span className="text-slate-500">Model:</span>
            <span className="text-green-500 font-bold">Gemini 2.5 Flash</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-500">Region:</span>
            <span className="text-cyan-400 font-bold">APAC-GCP-1</span>
          </div>
        </div>
      </div>
    </div>
  );
}
