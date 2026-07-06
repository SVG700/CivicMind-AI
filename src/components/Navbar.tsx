"use client";

import React, { useState } from "react";
import { useApp } from "@/context/AppContext";
import NotificationCenter from "./NotificationCenter";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { 
  Search, 
  Sun, 
  Moon, 
  User, 
  Menu, 
  X,
  Sparkles,
  CloudLightning
} from "lucide-react";

interface NavbarProps {
  onMenuToggle: () => void;
  isSidebarOpen: boolean;
}

export default function Navbar({ onMenuToggle, isSidebarOpen }: NavbarProps) {
  const { theme, toggleTheme, isQueryRunning, activeAgentId } = useApp();
  const [searchValue, setSearchValue] = useState("");
  const [isFocused, setIsFocused] = useState(false);

  return (
    <header className={cn(
      "my-4 mx-4 md:mx-6 rounded-2xl border border-slate-800/80 bg-slate-950/40 backdrop-blur-md flex items-center justify-between px-6 h-16 shrink-0 transition-all duration-300 shadow-md glass-panel relative z-30",
      theme === "light" && "bg-white/80 border-slate-200"
    )}>
      {/* Left side: Search & Menu toggle for mobile */}
      <div className="flex items-center gap-4 flex-1">
        <button
          onClick={onMenuToggle}
          className={cn(
            "p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800/50 transition-colors md:hidden cursor-pointer",
            theme === "light" && "text-slate-650 hover:text-slate-900 hover:bg-slate-100"
          )}
        >
          {isSidebarOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
        </button>

        {/* Global Live Simulation Status Badge */}
        {(isQueryRunning || activeAgentId) && (
          <div className="hidden lg:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-[10px] font-mono font-bold animate-pulse">
            <CloudLightning className="w-3 h-3" />
            <span>Agentic Orchestration Active</span>
          </div>
        )}

        {/* Raycast-style Animated Search Bar */}
        <div className="relative max-w-sm w-full hidden md:block">
          <span className="absolute inset-y-0 left-3.5 flex items-center pointer-events-none text-slate-500">
            <Search className="w-4 h-4" />
          </span>
          <motion.input
            type="text"
            placeholder="Search telemetry node logs..."
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            animate={{ width: isFocused ? "110%" : "100%" }}
            className={cn(
              "w-full h-9.5 pl-10 pr-4 rounded-xl bg-slate-950/70 border border-slate-850 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/20 transition-all duration-200",
              theme === "light" && "bg-slate-100 border-slate-200 text-slate-800 placeholder-slate-450 focus:border-cyan-600/50"
            )}
          />
        </div>
      </div>

      {/* Right side: Action Utilities & Profile */}
      <div className="flex items-center gap-3">
        {/* Hackathon Badge */}
        <div className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-gradient-to-r from-violet-600/15 to-indigo-600/15 border border-violet-500/20 text-[10px] font-mono font-bold text-indigo-400 tracking-wider">
          <Sparkles className="w-3 h-3 text-indigo-400 animate-pulse" />
          <span>GCP HACKATHON</span>
        </div>

        {/* Theme Toggle */}
        <button
          onClick={toggleTheme}
          className={cn(
            "p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800/50 transition-all duration-200 cursor-pointer",
            theme === "light" && "text-slate-605 hover:text-slate-900 hover:bg-slate-100"
          )}
          aria-label="Toggle theme"
        >
          {theme === "dark" ? (
            <Sun className="w-4 h-4 text-amber-400" />
          ) : (
            <Moon className="w-4 h-4 text-indigo-600" />
          )}
        </button>

        {/* Notification Center */}
        <NotificationCenter />

        {/* Divider */}
        <div className={cn(
          "w-px h-5 bg-slate-800/60",
          theme === "light" && "bg-slate-200"
        )} />

        {/* User Profile Info */}
        <div className="flex items-center gap-2.5 pl-1 select-none">
          <div className={cn(
            "w-8.5 h-8.5 rounded-xl bg-gradient-to-br from-cyan-400 via-blue-500 to-purple-600 flex items-center justify-center text-white text-xs font-semibold shadow-[0_0_10px_rgba(6,182,212,0.2)]",
            theme === "light" && "shadow-[0_0_10px_rgba(79,70,229,0.15)]"
          )}>
            <User className="w-4 h-4 text-white" />
          </div>
          <div className="hidden xl:flex flex-col text-left">
            <span className={cn(
              "text-[11px] font-bold text-slate-200 leading-none",
              theme === "light" && "text-slate-800"
            )}>
              Ops Director
            </span>
            <span className="text-[9px] text-slate-500 font-mono mt-0.5">
              Region APAC
            </span>
          </div>
        </div>
      </div>
    </header>
  );
}
