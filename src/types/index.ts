export interface AgentStepResult {
  agentId: string;
  agentName: string;
  status: "success" | "error";
  taskDescription: string;
  outputSummary: string;
  dataPointsUsed?: string[];
  latencyMs: number;
  resultData?: any;
}

export interface OrchestratedDecision {
  summary: string;
  insights: string[];
  riskAnalysis: {
    floodRisk: number;
    wasteIndex: number;
    healthcareAnomaly: boolean;
    trafficCongestionLevel: "low" | "medium" | "high";
    criticalFactor: string;
  };
  recommendations: Array<{
    id: number;
    action: string;
    priority: "high" | "medium" | "low";
    ward: string;
    evidence: string;
    agentContribution: string;
    dataSources: string[];
    confidence: number;
  }>;
  evidence: string;
  confidence: number;
  nextActions: string[];
  generatedReportId?: string;
  dispatchedAlertsCount?: number;
}

export interface TelemetryReading {
  ward: string;
  floodRisk: number;
  waterLevelM: number;
  waterLevelChangeMPerHour: number;
  soilSaturationPct: number;
  wasteOverflowPct: number;
  smartBinsTotal: number;
  smartBinsFull: number;
  trafficSpeedKmh: number;
  trafficCongestionLevel: "low" | "medium" | "high";
  clinicRespiratoryIntakes: number;
  clinicOccupancyPct: number;
  airQualityPm25: number;
  smartGridLoadMwh: number;
}

export interface RAGDocument {
  id: string;
  title: string;
  content: string;
  category: "flood" | "waste" | "health" | "logistics" | "policy" | "traffic" | "energy";
  source: string;
  date: string;
}

export interface ChartDataPoint {
  time: string;
  value: number;
  prediction?: number;
  baseline?: number;
}

