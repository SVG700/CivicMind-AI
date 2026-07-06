"use client";

import React, { useState } from "react";
import { mapIncidentPins } from "@/lib/mockData";
import { useApp } from "@/context/AppContext";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Layers, 
  MapPin, 
  Flame, 
  ShieldAlert, 
  Truck, 
  Plus, 
  Minus, 
  RefreshCw 
} from "lucide-react";

export default function InteractiveMap() {
  const { theme, alerts } = useApp();
  const [activeLayer, setActiveLayer] = useState<"pins" | "heatmap" | "risk" | "resources">("pins");
  const [selectedWard, setSelectedWard] = useState<string | null>(null);
  const [selectedPin, setSelectedPin] = useState<typeof mapIncidentPins[0] | null>(null);
  const [zoomLevel, setZoomLevel] = useState(1);

  // Base Wards config
  const baseWards = [
    { id: "ward-4", name: "Ward 4 (Riverside)", path: "M 50,150 C 70,120 120,110 160,130 C 200,150 250,130 290,160 C 330,190 280,240 230,250 C 180,260 100,240 50,150 Z", risk: "critical", riskScore: 85, color: "rgba(239, 68, 68, 0.4)", textX: 130, textY: 180 },
    { id: "ward-7", name: "Ward 7 (Market Sq.)", path: "M 290,160 C 320,130 380,120 420,140 C 460,160 480,220 440,260 C 400,300 330,290 280,250 C 280,240 330,190 290,160 Z", risk: "warning", riskScore: 62, color: "rgba(249, 115, 22, 0.35)", textX: 360, textY: 210 },
    { id: "ward-9", name: "Ward 9 (Industrial East)", path: "M 420,140 C 460,110 520,120 560,160 C 600,200 580,270 520,310 C 460,350 430,300 440,260 C 480,220 460,160 420,140 Z", risk: "warning", riskScore: 68, color: "rgba(249, 115, 22, 0.35)", textX: 500, textY: 220 },
    { id: "ward-12", name: "Ward 12 (Business District)", path: "M 230,250 C 280,240 330,290 280,350 C 230,410 150,390 120,350 C 90,310 180,260 230,250 Z", risk: "info", riskScore: 44, color: "rgba(59, 130, 246, 0.2)", textX: 210, textY: 330 },
    { id: "ward-1", name: "Ward 1 (North Sector)", path: "M 160,130 C 120,110 70,120 50,150 C 40,90 90,40 170,30 C 250,20 280,70 290,160 C 250,130 200,150 160,130 Z", risk: "success", riskScore: 28, color: "rgba(16, 185, 129, 0.15)", textX: 160, textY: 90 },
  ];

  // Recalculate ward risks based on alerts
  const wards = baseWards.map(ward => {
    const wardAlerts = alerts.filter(a => !a.read && a.ward.toLowerCase().includes(ward.id.replace("ward-", "")));
    const hasHighAlert = wardAlerts.some(a => a.priority === "high");
    const hasMediumAlert = wardAlerts.some(a => a.priority === "medium");

    let risk = "success";
    let riskScore = 20;
    let color = "rgba(16, 185, 129, 0.15)"; 

    if (hasHighAlert) {
      risk = "critical";
      riskScore = 85;
      color = "rgba(239, 68, 68, 0.45)"; 
    } else if (hasMediumAlert) {
      risk = "warning";
      riskScore = 65;
      color = "rgba(249, 115, 22, 0.35)"; 
    } else if (wardAlerts.length > 0) {
      risk = "info";
      riskScore = 44;
      color = "rgba(59, 130, 246, 0.25)"; 
    } else {
      const resolved = alerts.filter(a => a.read && a.ward.toLowerCase().includes(ward.id.replace("ward-", "")));
      if (resolved.length > 0) {
        risk = "info";
        riskScore = 25;
        color = "rgba(6, 182, 212, 0.15)";
      }
    }

    if (ward.id === "ward-4" && alerts.some(a => !a.read && a.category === "flood")) {
      risk = "critical";
      riskScore = 85;
      color = "rgba(239, 68, 68, 0.45)";
    }
    if (ward.id === "ward-7" && alerts.some(a => !a.read && a.category === "waste")) {
      risk = "warning";
      riskScore = 92;
      color = "rgba(249, 115, 22, 0.4)";
    }

    return { ...ward, risk, riskScore, color };
  });

  // Calculate dynamic map pins based on alerts
  const activePins = mapIncidentPins.map(pin => {
    const matchingAlert = alerts.find(a => 
      !a.read && 
      (a.ward.toLowerCase().includes(pin.ward.toLowerCase()) || 
       pin.ward.toLowerCase().includes(a.ward.toLowerCase())) &&
      a.category === pin.type
    );
    if (matchingAlert) {
      return {
        ...pin,
        intensity: matchingAlert.priority === "high" ? "high" : "medium",
        label: matchingAlert.title
      };
    }
    const resolved = alerts.find(a => 
      a.read && 
      (a.ward.toLowerCase().includes(pin.ward.toLowerCase()) || 
       pin.ward.toLowerCase().includes(a.ward.toLowerCase())) &&
      a.category === pin.type
    );
    return {
      ...pin,
      intensity: resolved ? ("low" as const) : pin.intensity,
      label: pin.label
    };
  });

  const handleWardClick = (wardName: string) => {
    setSelectedPin(null);
    setSelectedWard(selectedWard === wardName ? null : wardName);
  };

  const handlePinClick = (pin: typeof mapIncidentPins[0], e: React.MouseEvent) => {
    e.stopPropagation();
    setSelectedWard(null);
    setSelectedPin(selectedPin?.id === pin.id ? null : pin);
  };

  const handleZoom = (direction: "in" | "out") => {
    setZoomLevel(prev => {
      if (direction === "in") return Math.min(prev + 0.15, 1.8);
      return Math.max(prev - 0.15, 0.7);
    });
  };

  const handleReset = () => {
    setZoomLevel(1);
    setSelectedWard(null);
    setSelectedPin(null);
  };

  return (
    <div className={cn(
      "relative rounded-3xl border border-slate-800/80 bg-slate-950/20 backdrop-blur-md glass-panel flex flex-col overflow-hidden shadow-lg h-[460px] md:h-[500px]",
      theme === "light" && "bg-white border-slate-200"
    )}>
      {/* Map Control Bar */}
      <div className="absolute top-4 left-4 z-10 flex gap-2">
        <div className={cn(
          "flex gap-1.5 p-1 rounded-xl bg-slate-900/90 border border-slate-800 backdrop-blur-md shadow-md",
          theme === "light" && "bg-slate-50 border-slate-250"
        )}>
          {(["pins", "heatmap", "risk"] as const).map((layer) => (
            <button
              key={layer}
              onClick={() => setActiveLayer(layer)}
              className={cn(
                "px-2.5 py-1.5 rounded-lg text-[10px] font-bold font-mono tracking-wider uppercase transition-all cursor-pointer",
                activeLayer === layer
                  ? "bg-cyan-600 text-white shadow-sm"
                  : "text-slate-400 hover:text-slate-200"
              )}
            >
              {layer}
            </button>
          ))}
        </div>
      </div>

      {/* Map Navigation Controls */}
      <div className="absolute top-4 right-4 z-10 flex flex-col gap-1.5">
        <div className={cn(
          "flex flex-col rounded-xl bg-slate-900/90 border border-slate-800 backdrop-blur-md overflow-hidden shadow-md",
          theme === "light" && "bg-slate-50 border-slate-250"
        )}>
          <button
            onClick={() => handleZoom("in")}
            className="p-2 text-slate-450 hover:text-white hover:bg-slate-800/60 border-b border-slate-800/50 cursor-pointer"
            title="Zoom In"
          >
            <Plus className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => handleZoom("out")}
            className="p-2 text-slate-450 hover:text-white hover:bg-slate-800/60 border-b border-slate-800/50 cursor-pointer"
            title="Zoom Out"
          >
            <Minus className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={handleReset}
            className="p-2 text-slate-455 hover:text-white hover:bg-slate-800/60 cursor-pointer"
            title="Reset Map View"
          >
            <RefreshCw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Map Canvas (SVG wrapper) */}
      <div className="flex-1 w-full h-full relative cursor-grab active:cursor-grabbing overflow-hidden bg-[#07090f]/30">
        
        {/* Futuristic Grid Overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none" />

        <div
          className="w-full h-full flex items-center justify-center transition-transform duration-300"
          style={{ transform: `scale(${zoomLevel})` }}
          onClick={() => { setSelectedWard(null); setSelectedPin(null); }}
        >
          <svg
            viewBox="0 0 650 400"
            className="w-full max-w-[620px] h-auto overflow-visible select-none"
          >
            <defs>
              {/* Glow Gradients */}
              <radialGradient id="criticalGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#ef4444" stopOpacity="0.25" />
                <stop offset="100%" stopColor="#ef4444" stopOpacity="0.0" />
              </radialGradient>
              <radialGradient id="warningGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#f97316" stopOpacity="0.2" />
                <stop offset="100%" stopColor="#f97316" stopOpacity="0.0" />
              </radialGradient>
              <radialGradient id="infoGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.15" />
                <stop offset="100%" stopColor="#06b6d4" stopOpacity="0.0" />
              </radialGradient>

              {/* Ward Fills */}
              <linearGradient id="wardCriticalGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="rgba(239, 68, 68, 0.35)" />
                <stop offset="100%" stopColor="rgba(239, 68, 68, 0.08)" />
              </linearGradient>
              <linearGradient id="wardWarningGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="rgba(249, 115, 22, 0.28)" />
                <stop offset="100%" stopColor="rgba(249, 115, 22, 0.05)" />
              </linearGradient>
              <linearGradient id="wardInfoGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="rgba(59, 130, 246, 0.2)" />
                <stop offset="100%" stopColor="rgba(59, 130, 246, 0.03)" />
              </linearGradient>
              <linearGradient id="wardSuccessGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="rgba(16, 185, 129, 0.15)" />
                <stop offset="100%" stopColor="rgba(16, 185, 129, 0.02)" />
              </linearGradient>
            </defs>

            {/* Radar Sweep Arc */}
            <circle cx="325" cy="200" r="160" stroke="rgba(6, 182, 212, 0.05)" fill="transparent" strokeWidth="1" />
            <circle cx="325" cy="200" r="260" stroke="rgba(6, 182, 212, 0.03)" fill="transparent" strokeWidth="0.5" strokeDasharray="4 8" />

            {/* Heatmap Glow Layers */}
            {activeLayer === "heatmap" && (
              <g className="animate-pulse">
                {wards.map((ward) => (
                  <circle
                    key={`glow-${ward.id}`}
                    cx={ward.textX}
                    cy={ward.textY}
                    r={ward.risk === "critical" ? 120 : ward.risk === "warning" ? 90 : 60}
                    fill={ward.risk === "critical" ? "url(#criticalGlow)" : ward.risk === "warning" ? "url(#warningGlow)" : "url(#infoGlow)"}
                    pointerEvents="none"
                  />
                ))}
              </g>
            )}

            {/* Ward Regions */}
            <g>
              {wards.map((ward) => {
                const isSelected = selectedWard === ward.name;
                const isRiskLayer = activeLayer === "risk" || activeLayer === "pins";
                
                // Determine grad fill
                let fillVal = "rgba(30, 41, 59, 0.1)";
                if (isRiskLayer) {
                  if (ward.risk === "critical") fillVal = "url(#wardCriticalGrad)";
                  else if (ward.risk === "warning") fillVal = "url(#wardWarningGrad)";
                  else if (ward.risk === "info") fillVal = "url(#wardInfoGrad)";
                  else fillVal = "url(#wardSuccessGrad)";
                }

                return (
                  <g key={ward.id}>
                    <path
                      d={ward.path}
                      fill={fillVal}
                      stroke={isSelected ? "#06b6d4" : theme === "light" ? "rgba(0,0,0,0.15)" : "rgba(255,255,255,0.06)"}
                      strokeWidth={isSelected ? 2 : 1.2}
                      className="transition-all duration-300 cursor-pointer hover:stroke-cyan-500/70"
                      onClick={(e) => { e.stopPropagation(); handleWardClick(ward.name); }}
                    />
                    {/* Ward Labels */}
                    <text
                      x={ward.textX}
                      y={ward.textY}
                      textAnchor="middle"
                      className={cn(
                        "text-[9px] font-bold font-mono tracking-wide pointer-events-none fill-slate-500 select-none",
                        isSelected && "fill-cyan-400 font-extrabold"
                      )}
                    >
                      {ward.id.toUpperCase()}
                    </text>
                  </g>
                );
              })}
            </g>

            {/* Map Telemetry Incident Pins */}
            {activeLayer === "pins" && (
              <g>
                {activePins.map((pin) => {
                  const scaleX = (pin.lng - 77.57) * 9000;
                  const scaleY = (13.0 - pin.lat) * 9000;
                  const isSelected = selectedPin?.id === pin.id;

                  const colorClass = pin.intensity === "high" 
                    ? "fill-rose-500 stroke-rose-500" 
                    : pin.intensity === "medium" 
                    ? "fill-amber-500 stroke-amber-500" 
                    : "fill-cyan-500 stroke-cyan-500";

                  return (
                    <g
                      key={pin.id}
                      className="cursor-pointer"
                      onClick={(e) => handlePinClick(pin, e)}
                    >
                      {/* Pulsing ring */}
                      <circle
                        cx={scaleX}
                        cy={scaleY}
                        r={isSelected ? 14 : 7}
                        className={cn("opacity-45 animate-ping", colorClass)}
                        style={{ transformOrigin: `${scaleX}px ${scaleY}px` }}
                      />
                      
                      {/* Bounding glow card */}
                      <circle
                        cx={scaleX}
                        cy={scaleY}
                        r="5"
                        className={cn("stroke-slate-950 stroke-[1.5]", colorClass)}
                      />
                      <path
                        d={`M ${scaleX} ${scaleY - 11} L ${scaleX - 3.5} ${scaleY - 6} L ${scaleX + 3.5} ${scaleY - 6} Z`}
                        className={colorClass}
                      />
                    </g>
                  );
                })}
              </g>
            )}
          </svg>
        </div>
      </div>

      {/* Map Bottom Status Drawer */}
      <div className={cn(
        "px-6 py-3.5 bg-slate-950/80 border-t border-slate-900 flex justify-between items-center text-[10px] font-mono select-none z-10",
        theme === "light" && "bg-slate-50 border-slate-200 text-slate-700"
      )}>
        <div>
          {selectedWard ? (
            <span className="text-cyan-400 font-semibold">{selectedWard} telemetry active</span>
          ) : selectedPin ? (
            <span className="text-cyan-400 font-semibold">{selectedPin.label} selected</span>
          ) : (
            <span className="text-slate-500">Awaiting target selection...</span>
          )}
        </div>
        
        {/* Risk Legends */}
        <div className="flex gap-4 font-bold text-[9px] tracking-wide">
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-rose-500 shadow-[0_0_8px_rgba(239,68,68,0.5)]" />
            <span>CRITICAL</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-amber-500 shadow-[0_0_8px_rgba(249,115,22,0.5)]" />
            <span>WARNING</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-cyan-500 shadow-[0_0_8px_rgba(6,182,212,0.5)]" />
            <span>NOMINAL</span>
          </div>
        </div>
      </div>

      {/* Detail Overlay Card */}
      <AnimatePresence>
        {(selectedWard || selectedPin) && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className={cn(
              "absolute bottom-16 left-6 max-w-[280px] md:max-w-sm rounded-2xl p-4.5 bg-slate-950/95 backdrop-blur-md border border-slate-800/80 z-20 text-xs shadow-[0_10px_35px_rgba(0,0,0,0.6)] glass-panel",
              theme === "light" && "bg-white/95 border-slate-200 text-slate-800 shadow-md"
            )}
          >
            {selectedPin ? (
              <div>
                <div className="flex items-center justify-between mb-2 pb-1.5 border-b border-slate-800/40">
                  <span className="font-extrabold text-slate-200">{selectedPin.label}</span>
                  <span className={cn(
                    "px-1.5 py-0.5 rounded text-[8px] font-mono uppercase tracking-wider font-extrabold border",
                    selectedPin.intensity === "high" ? "bg-rose-500/10 text-rose-455 border-rose-500/25" : "bg-amber-500/10 text-amber-455 border-amber-500/25"
                  )}>{selectedPin.intensity}</span>
                </div>
                <p className="text-slate-400 text-[11px] leading-relaxed mb-3 font-medium">
                  Live telemetry broadcast active at coordinate markers [{selectedPin.lat.toFixed(4)}N, {selectedPin.lng.toFixed(4)}E] in {selectedPin.ward}.
                </p>
                <div className="grid grid-cols-2 gap-2 border-t border-slate-800/40 pt-2 text-[9px] font-mono">
                  <div>
                    <span className="text-slate-500 block font-bold">NODE TYPE</span>
                    <span className="text-slate-300 font-bold capitalize">{selectedPin.type} feed</span>
                  </div>
                  <div>
                    <span className="text-slate-500 block font-bold">STATE</span>
                    <span className="text-cyan-400 font-bold">Synced</span>
                  </div>
                </div>
              </div>
            ) : (
              <div>
                {(() => {
                  const wardName = selectedWard!.includes(":") ? "" : selectedWard;
                  const ward = wards.find(w => w.name === wardName);
                  if (!ward) return <div>{selectedWard}</div>;
                  
                  return (
                    <div>
                      <h4 className="font-extrabold text-sm text-slate-200 mb-1 pb-1.5 border-b border-slate-800/40">{ward.name}</h4>
                      <div className="flex items-center justify-between mb-2 text-[11px]">
                        <span className="text-slate-500">Risk Assessment:</span>
                        <span className={cn(
                          "font-bold font-mono text-xs",
                          ward.riskScore > 75 ? "text-rose-450" : ward.riskScore > 50 ? "text-amber-455" : "text-blue-455"
                        )}>{ward.riskScore}%</span>
                      </div>
                      <p className="text-slate-400 text-[11px] leading-relaxed mb-3 font-medium">
                        Autonomous models indicate active risk variables inside this ward block. Operational mitigations mapped.
                      </p>
                      <div className="border-t border-slate-800/40 pt-2 text-[9px] font-mono flex justify-between">
                        <div>
                          <span className="text-slate-500 block font-bold">POPULATION</span>
                          <span className="text-slate-300 font-bold">42,500</span>
                        </div>
                        <div>
                          <span className="text-slate-500 block font-bold">ACTIVE ALERTS</span>
                          <span className="text-slate-300 font-bold">
                            {ward.id === "ward-4" ? "2 Critical" : ward.id === "ward-7" ? "1 Severe" : "None"}
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                })()}
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
