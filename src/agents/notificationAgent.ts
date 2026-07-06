import { AgentStepResult } from "@/types";

export interface NotificationAgentOutput {
  alertsDispatched: Array<{
    title: string;
    message: string;
    priority: "high" | "medium" | "low";
    category: string;
    ward: string;
  }>;
}

/**
 * Notification Agent - Analyzes the decision output and dispatches alerts to the notification system.
 */
export async function runNotificationAgent(reportAgentResult: any): Promise<AgentStepResult> {
  const startTime = Date.now();
  console.log("🤖 [NotificationAgent] Evaluating thresholds and queuing alert dispatches...");

  const data = reportAgentResult.resultData;
  if (!data || !data.decision) {
    throw new Error("Missing decision parameters from ReportAgent");
  }

  const decision = data.decision;
  const alertsDispatched: NotificationAgentOutput["alertsDispatched"] = [];

  // Check flood risk threshold
  if (decision.riskAnalysis.floodRisk >= 75) {
    alertsDispatched.push({
      title: "Pre-Inundation Crisis Alert Ward 4",
      message: `Flood risk index is at ${decision.riskAnalysis.floodRisk}%. Mobile pumps and barrier dispatches initiated.`,
      priority: "high",
      category: "flood",
      ward: "Ward 4 (Riverside)"
    });
  }

  // Check waste threshold
  if (decision.riskAnalysis.wasteIndex >= 80) {
    alertsDispatched.push({
      title: "Waste Overflow warning Ward 7",
      message: `Market Square waste load is at ${decision.riskAnalysis.wasteIndex}%. Reserve truck routing scheduled for 06:30 AM.`,
      priority: "medium",
      category: "waste",
      ward: "Ward 7 (Market Sq.)"
    });
  }

  // Check healthcare anomaly
  if (decision.riskAnalysis.healthcareAnomaly) {
    alertsDispatched.push({
      title: "Clinical Respiratory Anomaly East Sector",
      message: "Unusual respiratory intakes uptick detected. Surge staffing triggered.",
      priority: "high",
      category: "health",
      ward: "Ward 9 (Industrial East)"
    });
  }

  // If no critical thresholds are breached, dispatch a low priority log report
  if (alertsDispatched.length === 0) {
    alertsDispatched.push({
      title: "Standard Telemetry Audit Completed",
      message: "All monitored ward sensors are within baseline limits.",
      priority: "low",
      category: "energy",
      ward: "Command HQ"
    });
  }

  const resultData: NotificationAgentOutput = {
    alertsDispatched
  };

  const latencyMs = Date.now() - startTime;
  return {
    agentId: "notify-agent",
    agentName: "Notification Agent",
    status: "success",
    taskDescription: "Inspects decision matrices and triggers system webhook dispatches.",
    outputSummary: `Triggered ${alertsDispatched.length} alert notifications.`,
    dataPointsUsed: ["Decision risk metrics"],
    latencyMs,
    resultData
  };
}
