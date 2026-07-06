"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { 
  KPIItem, 
  AlertItem, 
  AgentState, 
  initialKPIs, 
  initialAlerts, 
  initialAgents, 
  getQueryResponse,
  mockInsights 
} from "@/lib/mockData";

export interface SystemSettings {
  geminiModel: string;
  anomalyThreshold: number;
  alertEmail: string;
  alertSMS: string;
  refreshInterval: number;
  visionEnabled: boolean;
  googleMapsApiKey: string;
  vertexProject: string;
}

interface AppContextType {
  theme: "dark" | "light";
  toggleTheme: () => void;
  kpis: KPIItem[];
  alerts: AlertItem[];
  agents: AgentState[];
  insights: typeof mockInsights;
  currentQuery: string | null;
  currentResult: any | null;
  isQueryRunning: boolean;
  activeAgentId: string | null;
  settings: SystemSettings;
  updateSettings: (settings: Partial<SystemSettings>) => void;
  runQuerySimulation: (queryText: string) => void;
  markAlertAsRead: (id: string) => void;
  clearAlerts: () => void;
  addSystemAlert: (alert: Omit<AlertItem, "id" | "timestamp" | "read">) => void;
  setKpiValue: (id: string, value: string | number, change?: string, status?: KPIItem["status"]) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  // Theme state
  const [theme, setTheme] = useState<"dark" | "light">("dark");

  // Domain states
  const [kpis, setKpis] = useState<KPIItem[]>(initialKPIs);
  const [alerts, setAlerts] = useState<AlertItem[]>(initialAlerts);
  const [agents, setAgents] = useState<AgentState[]>(initialAgents);
  const [insights, setInsights] = useState(mockInsights);
  const [settings, setSettings] = useState<SystemSettings>({
    geminiModel: "gemini-2.5-pro-experimental",
    anomalyThreshold: 75,
    alertEmail: "admin@civicmind.gov",
    alertSMS: "+1 (555) 019-2834",
    refreshInterval: 10,
    visionEnabled: true,
    googleMapsApiKey: "AIzaSyD-MOCK_KEY_482910",
    vertexProject: "gcp-apac-civicmind-prod",
  });

  // Query workflow simulation state
  const [currentQuery, setCurrentQuery] = useState<string | null>(null);
  const [currentResult, setCurrentResult] = useState<any | null>(null);
  const [isQueryRunning, setIsQueryRunning] = useState(false);
  const [activeAgentId, setActiveAgentId] = useState<string | null>(null);

  // Sync dark class on document element
  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
      root.style.colorScheme = "dark";
    } else {
      root.classList.remove("dark");
      root.style.colorScheme = "light";
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => (prev === "dark" ? "light" : "dark"));
  };

  const markAlertAsRead = (id: string) => {
    setAlerts(prev => prev.map(a => (a.id === id ? { ...a, read: true } : a)));
    // Also update active alerts KPI
    setKpis(prev => prev.map(k => {
      if (k.id === "active-alerts") {
        const count = alerts.filter(a => !a.read && a.id !== id).length;
        return {
          ...k,
          value: count,
          change: count > 0 ? `+${count} unresolved` : "All alerts resolved"
        };
      }
      return k;
    }));
  };

  const clearAlerts = () => {
    setAlerts([]);
    setKpis(prev => prev.map(k => {
      if (k.id === "active-alerts") {
        return { ...k, value: 0, change: "All alerts resolved", status: "success" };
      }
      return k;
    }));
  };

  const addSystemAlert = (newAlert: Omit<AlertItem, "id" | "timestamp" | "read">) => {
    const freshAlert: AlertItem = {
      ...newAlert,
      id: `alert-${Date.now()}`,
      timestamp: "Just now",
      read: false
    };
    setAlerts(prev => [freshAlert, ...prev]);
    setKpis(prev => prev.map(k => {
      if (k.id === "active-alerts") {
        const count = typeof k.value === "number" ? k.value + 1 : 1;
        return {
          ...k,
          value: count,
          change: `+${count} unresolved`,
          status: "critical"
        };
      }
      return k;
    }));
  };

  const setKpiValue = (id: string, value: string | number, change?: string, status?: KPIItem["status"]) => {
    setKpis(prev => prev.map(k => {
      if (k.id === id) {
        return {
          ...k,
          value,
          ...(change !== undefined && { change }),
          ...(status !== undefined && { status })
        };
      }
      return k;
    }));
  };

  const updateSettings = (newSettings: Partial<SystemSettings>) => {
    setSettings(prev => ({ ...prev, ...newSettings }));
  };

  // The multi-agent workflow simulation calling secure API Route
  const runQuerySimulation = async (queryText: string) => {
    if (isQueryRunning) return;

    setIsQueryRunning(true);
    setCurrentQuery(queryText);
    setCurrentResult(null);

    // Initial state: Reset all agents to idle and start Data Agent visual loading
    setAgents(initialAgents.map((agent, index) => {
      if (index === 0) {
        return {
          ...agent,
          status: "working",
          currentTask: "Gathering telemetry database records and local policy context...",
          progress: 25,
          result: null
        };
      }
      return { ...agent, status: "idle", progress: 0, result: null };
    }));
    setActiveAgentId("data-agent");

    try {
      // Trigger the real server-side API call running Gemini and multi-agents
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: queryText })
      });

      if (!response.ok) {
        throw new Error("Orchestration server returned an error");
      }

      const data = await response.json();
      const stepsData = data.steps; // Array of AgentStepResult
      const decision = data.decision; // OrchestratedDecision

      // Staggered playback timer (1.2s per agent) to visually show progression with the actual results
      const playbackStep = (idx: number) => {
        if (idx >= stepsData.length) {
          // Finish orchestration
          setIsQueryRunning(false);
          setActiveAgentId(null);
          setCurrentResult(decision);

          // Update dynamic values in KPI dashboard based on risk analysis
          setKpiValue("flood-risk", `${decision.riskAnalysis.floodRisk}%`, 
            decision.riskAnalysis.floodRisk > 75 ? "+14% critical warning" : "Normal level",
            decision.riskAnalysis.floodRisk > 75 ? "critical" : "info"
          );
          setKpiValue("waste-index", `${decision.riskAnalysis.wasteIndex}`, 
            decision.riskAnalysis.wasteIndex > 80 ? "Capacity threshold exceeded" : "Nominal",
            decision.riskAnalysis.wasteIndex > 80 ? "warning" : "success"
          );

          if (decision.riskAnalysis.healthcareAnomaly) {
            setKpiValue("healthcare-alerts", "Anomaly Detected", "+18% respiratory spike", "warning");
          }

          // Add alerts dispatched by the notification agent dynamically
          const notifyStep = stepsData.find((s: any) => s.agentId === "notify-agent");
          if (notifyStep && notifyStep.resultData && notifyStep.resultData.alertsDispatched) {
            notifyStep.resultData.alertsDispatched.forEach((alert: any) => {
              addSystemAlert({
                title: alert.title,
                message: alert.message,
                priority: alert.priority,
                category: alert.category,
                ward: alert.ward
              });
            });
          }
          return;
        }

        const step = stepsData[idx];
        setAgents(prevAgents => 
          prevAgents.map(agent => {
            if (agent.id === step.agentId) {
              return {
                ...agent,
                status: step.status === "success" ? "success" : "error",
                progress: 100,
                result: step.outputSummary || "Completed.",
                currentTask: "Execution finished."
              };
            }
            const nextStep = stepsData[idx + 1];
            if (nextStep && agent.id === nextStep.agentId) {
              setActiveAgentId(agent.id);
              return {
                ...agent,
                status: "working",
                currentTask: nextStep.taskDescription || "Processing stream data...",
                progress: 50,
                result: null
              };
            }
            return agent;
          })
        );

        setTimeout(() => playbackStep(idx + 1), 1200);
      };

      // Start playback
      playbackStep(0);

    } catch (err: any) {
      console.error("Pipeline playback failed:", err);
      // Fallback: make it look like error state in visualizer
      setAgents(prev => prev.map(a => ({ ...a, status: "error", currentTask: "Orchestrator timeout or error" })));
      setIsQueryRunning(false);
      setActiveAgentId(null);
    }
  };

  return (
    <AppContext.Provider
      value={{
        theme,
        toggleTheme,
        kpis,
        alerts,
        agents,
        insights,
        currentQuery,
        currentResult,
        isQueryRunning,
        activeAgentId,
        settings,
        updateSettings,
        runQuerySimulation,
        markAlertAsRead,
        clearAlerts,
        addSystemAlert,
        setKpiValue,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error("useApp must be used within an AppProvider");
  }
  return context;
}
