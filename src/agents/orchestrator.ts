import { runDataAgent } from "./dataAgent";
import { runForecastAgent } from "./forecastAgent";
import { runVisionAgent } from "./visionAgent";
import { runRecommendationAgent } from "./recommendationAgent";
import { runReportAgent } from "./reportAgent";
import { runNotificationAgent } from "./notificationAgent";
import { AgentStepResult, OrchestratedDecision } from "@/types";

export interface PipelineResult {
  decision: OrchestratedDecision;
  steps: AgentStepResult[];
  totalLatencyMs: number;
}

/**
 * Orchestrator - Coordinates sequence: Data -> Forecast -> Vision -> Recommendation -> Report -> Notification.
 * Exposes a clean function wrapping all agent pipeline outputs.
 */
export async function runDecisionIntelligencePipeline(query: string): Promise<PipelineResult> {
  const startTime = Date.now();
  console.log(`🤖 [Orchestrator] Starting decision intelligence pipeline for query: "${query}"`);

  const steps: AgentStepResult[] = [];

  // Step 1: Data Agent Ingestion
  const dataResult = await runDataAgent(query);
  steps.push(dataResult);
  if (dataResult.status === "error") {
    throw new Error(`Data Agent execution failed: ${dataResult.outputSummary}`);
  }

  // Step 2: Forecast Agent Analysis
  const forecastResult = await runForecastAgent(dataResult);
  steps.push(forecastResult);
  if (forecastResult.status === "error") {
    throw new Error(`Forecast Agent execution failed: ${forecastResult.outputSummary}`);
  }

  // Step 3: Vision Agent Verification
  const visionResult = await runVisionAgent(dataResult);
  steps.push(visionResult);
  if (visionResult.status === "error") {
    throw new Error(`Vision Agent execution failed: ${visionResult.outputSummary}`);
  }

  // Step 4: Recommendation Agent Prioritization
  const recResult = await runRecommendationAgent(dataResult, forecastResult, visionResult);
  steps.push(recResult);
  if (recResult.status === "error") {
    throw new Error(`Recommendation Agent execution failed: ${recResult.outputSummary}`);
  }

  // Step 5: Report Agent LLM Synthesis (Real Gemini API call)
  const reportResult = await runReportAgent(dataResult, forecastResult, visionResult, recResult);
  steps.push(reportResult);
  if (reportResult.status === "error") {
    throw new Error(`Report Agent execution failed: ${reportResult.outputSummary}`);
  }

  // Step 6: Notification Agent Alert Triggering
  const notifyResult = await runNotificationAgent(reportResult);
  steps.push(notifyResult);
  if (notifyResult.status === "error") {
    throw new Error(`Notification Agent execution failed: ${notifyResult.outputSummary}`);
  }

  const decision = reportResult.resultData.decision;
  const totalLatencyMs = Date.now() - startTime;

  console.log(`🤖 [Orchestrator] Pipeline execution completed successfully in ${totalLatencyMs}ms.`);

  return {
    decision,
    steps,
    totalLatencyMs
  };
}
