import { AgentStepResult } from "@/types";
import { generatePredictiveTrend } from "@/services/bigQueryService";

export interface ForecastAgentOutput {
  primaryMetric: string;
  forecastValue: number;
  anomalyDetected: boolean;
  forecastChartData: any[];
}

/**
 * Forecast Agent - Performs analytical mathematical trend forecasting.
 */
export async function runForecastAgent(dataAgentResult: any): Promise<AgentStepResult> {
  const startTime = Date.now();
  console.log("🤖 [ForecastAgent] Processing forecasting regressions...");

  const data = dataAgentResult.resultData;
  if (!data) {
    throw new Error("Missing input telemetry context from DataAgent");
  }

  const query = data.query.toLowerCase();
  
  let primaryMetric = "overall-risk";
  let forecastValue = 12;
  let anomalyDetected = false;
  let forecastChartData: any[] = [];

  if (query.includes("flood") || query.includes("rain") || query.includes("water")) {
    primaryMetric = "Ward 4 Water Level";
    // Baseline water level: 1.62m, forecast drift: +0.15m per step, volatility: 0.2
    forecastChartData = generatePredictiveTrend(1.62, 0.2, 0.15, 7);
    // Final forecasted value at peak
    forecastValue = forecastChartData[forecastChartData.length - 1].prediction;
    anomalyDetected = forecastValue > 1.8; // Exceeds flood safety line
  } else if (query.includes("waste") || query.includes("overflow") || query.includes("trash") || query.includes("sanitation")) {
    primaryMetric = "Ward 7 Waste Fill %";
    forecastChartData = generatePredictiveTrend(82, 5, 2.5, 7);
    forecastValue = forecastChartData[forecastChartData.length - 1].prediction;
    anomalyDetected = forecastValue > 80;
  } else if (query.includes("health") || query.includes("hospital") || query.includes("clinic") || query.includes("pm25") || query.includes("healthcare")) {
    primaryMetric = "Ward 9 Respiratory Intakes";
    forecastChartData = generatePredictiveTrend(28, 4, 3, 7);
    forecastValue = forecastChartData[forecastChartData.length - 1].prediction;
    anomalyDetected = forecastValue > 25;
  } else if (query.includes("traffic") || query.includes("congestion") || query.includes("gridlock") || query.includes("transit")) {
    primaryMetric = "Ward 7 Traffic Speed";
    forecastChartData = generatePredictiveTrend(24, 4, -1.5, 7);
    forecastValue = forecastChartData[forecastChartData.length - 1].prediction;
    anomalyDetected = forecastValue < 15;
  } else if (query.includes("energy") || query.includes("power") || query.includes("grid") || query.includes("electricity")) {
    primaryMetric = "Ward 12 Grid Load";
    forecastChartData = generatePredictiveTrend(120, 5, 2, 7);
    forecastValue = forecastChartData[forecastChartData.length - 1].prediction;
    anomalyDetected = forecastValue > 110;
  } else {
    primaryMetric = "Platform System Stress";
    forecastChartData = generatePredictiveTrend(50, 5, 0.5, 7);
    forecastValue = forecastChartData[forecastChartData.length - 1].prediction;
    anomalyDetected = false;
  }

  const resultData: ForecastAgentOutput = {
    primaryMetric,
    forecastValue,
    anomalyDetected,
    forecastChartData
  };

  const latencyMs = Date.now() - startTime;
  return {
    agentId: "forecast-agent",
    agentName: "Forecast Agent",
    status: "success",
    taskDescription: `Computes 24-hour predictive models for primary metric: ${primaryMetric}`,
    outputSummary: `Forecasted ${primaryMetric} to hit ${Math.round(forecastValue * 10) / 10}. Anomaly warning: ${anomalyDetected}.`,
    dataPointsUsed: [`Historical trends for ${primaryMetric}`],
    latencyMs,
    resultData
  };
}
