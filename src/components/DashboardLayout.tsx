"use client";

import React, { useState, useEffect, useRef } from "react";
import { AppProvider, useApp } from "@/context/AppContext";
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";
import { usePathname } from "next/navigation";
import { AlertTriangle, BrainCircuit, Activity } from "lucide-react";

interface Toast {
  id: string;
  title: string;
  message: string;
}

function LayoutContent({ children }: { children: React.ReactNode }) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [showSplash, setShowSplash] = useState(true);
  const { theme, alerts } = useApp();
  const pathname = usePathname();

  // Floating Toast Notifications state
  const [toasts, setToasts] = useState<Toast[]>([]);
  const prevAlertsCount = useRef(alerts.length);

  // Splash screen timer
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowSplash(false);
    }, 1800);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    // Detect new alerts and display toast
    if (alerts.length > prevAlertsCount.current) {
      const newAlert = alerts[0];
      if (newAlert && !newAlert.read) {
        const toastId = `toast-${Date.now()}`;
        setToasts(prev => [...prev, {
          id: toastId,
          title: newAlert.title,
          message: newAlert.message
        }]);

        // Auto dismiss after 4 seconds
        setTimeout(() => {
          setToasts(prev => prev.filter(t => t.id !== toastId));
        }, 4000);
      }
    }
    prevAlertsCount.current = alerts.length;
  }, [alerts]);

  const handleMenuToggle = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  return (
    <div className={cn(
      "flex h-screen w-screen overflow-hidden bg-[#07090F] font-sans antialiased text-slate-205 selection:bg-cyan-500/20 selection:text-cyan-300 transition-colors duration-300 relative",
      theme === "light" && "bg-slate-50 text-slate-900"
    )}>
      {/* Dynamic Animated Ambient Background Gradients (Pure CSS for performance) */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute top-[-15%] left-[-15%] w-[60%] h-[60%] rounded-full bg-cyan-500/[0.03] blur-[130px] animate-[pulse_8s_infinite_alternate]" />
        <div className="absolute bottom-[-15%] right-[-15%] w-[60%] h-[60%] rounded-full bg-purple-500/[0.03] blur-[130px] animate-[pulse_10s_infinite_alternate]" style={{ animationDelay: '2s' }} />
      </div>

      {/* FULLSCREEN STARTUP SPLASH SCREEN */}
      <AnimatePresence>
        {showSplash && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.02 }}
            transition={{ duration: 0.35, ease: "easeInOut" }}
            className="fixed inset-0 bg-[#07090F] z-[100] flex flex-col items-center justify-center space-y-6 select-none"
          >
            {/* Logo animation */}
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: [0.9, 1.05, 1], opacity: 1 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-cyan-500 via-blue-600 to-purple-600 flex items-center justify-center text-white shadow-[0_0_30px_rgba(6,182,212,0.35)]"
            >
              <BrainCircuit className="w-9 h-9 animate-pulse" />
            </motion.div>

            <div className="text-center space-y-2.5">
              <h2 className="text-sm font-extrabold tracking-widest text-white uppercase font-mono bg-gradient-to-r from-white via-slate-100 to-slate-400 bg-clip-text text-transparent">
                CivicMind AI OS
              </h2>
              <p className="text-[9px] text-cyan-400 font-mono tracking-widest uppercase font-bold animate-pulse">
                Initializing cognitive decision mesh...
              </p>
            </div>

            {/* Line loading bar */}
            <div className="w-48 h-0.5 bg-slate-900 rounded-full overflow-hidden relative">
              <motion.div
                initial={{ left: "-100%" }}
                animate={{ left: "100%" }}
                transition={{ duration: 1.5, repeat: 0, ease: "easeInOut" }}
                className="absolute inset-y-0 w-2/3 bg-cyan-500 rounded-full"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Toast Notification Container */}
      <div className="fixed top-6 right-6 z-[60] pointer-events-none space-y-3 max-w-sm w-full">
        <AnimatePresence>
          {toasts.map((toast) => (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, x: 40, scale: 0.95 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 40, scale: 0.95 }}
              transition={{ duration: 0.28, ease: "easeOut" }}
              className={cn(
                "pointer-events-auto w-full p-4 rounded-2xl bg-slate-950/95 border border-slate-800 shadow-[0_10px_30px_rgba(0,0,0,0.6)] backdrop-blur-md flex items-start gap-3",
                theme === "light" && "bg-white border-slate-200 shadow-md text-slate-800"
              )}
            >
              <div className="w-8 h-8 rounded-xl bg-rose-500/10 border border-rose-500/20 flex items-center justify-center shrink-0 text-rose-500">
                <AlertTriangle className="w-4 h-4" />
              </div>
              <div className="flex-1 min-w-0">
                <h4 className={cn(
                  "text-xs font-bold text-slate-200 leading-snug",
                  theme === "light" && "text-slate-850"
                )}>
                  {toast.title}
                </h4>
                <p className="text-[10px] text-slate-450 mt-0.5 leading-relaxed font-semibold">
                  {toast.message}
                </p>
              </div>
              <button 
                onClick={() => setToasts(prev => prev.filter(t => t.id !== toast.id))}
                className="text-slate-500 hover:text-white font-bold text-xs shrink-0 cursor-pointer"
              >
                ×
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Sidebar for Desktop */}
      <Sidebar className="hidden md:flex relative z-10" />

      {/* Slide-out Sidebar for Mobile */}
      <AnimatePresence>
        {isSidebarOpen && (
          <div className="md:hidden fixed inset-0 z-40 flex">
            {/* Backdrop */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm" 
              onClick={handleMenuToggle}
            />
            {/* Sidebar Panel */}
            <motion.div 
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", stiffness: 350, damping: 30 }}
              className="relative flex-1 flex flex-col max-w-xs w-full bg-slate-900 border-r border-slate-800 z-50 animate-in fade-in"
            >
              <Sidebar className="w-full h-full my-0 ml-0 rounded-none border-0" onClose={handleMenuToggle} />
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Main Content Pane */}
      <div className="flex-1 flex flex-col overflow-hidden relative z-10">
        {/* Top Navbar */}
        <Navbar onMenuToggle={handleMenuToggle} isSidebarOpen={isSidebarOpen} />

        {/* Dynamic Route View */}
        <main className="flex-1 overflow-y-auto p-4 md:p-6 lg:px-8 lg:pb-8 lg:pt-2">
          {/* Animated Route Wrapper (250ms duration) */}
          <AnimatePresence mode="wait">
            <motion.div
              key={pathname}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="max-w-[1600px] mx-auto space-y-6 md:space-y-8 pb-10"
            >
              {children}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <AppProvider>
      <LayoutContent>{children}</LayoutContent>
    </AppProvider>
  );
}
