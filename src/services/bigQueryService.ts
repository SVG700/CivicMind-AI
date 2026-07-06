import { TelemetryReading, ChartDataPoint } from "@/types";

// Base telemetry data that can be queried and modified dynamically
const baseTelemetry: TelemetryReading[] = [
  {
    ward: "Ward 1 (North)",
    floodRisk: 28,
    waterLevelM: 0.6,
    waterLevelChangeMPerHour: 0.01,
    soilSaturationPct: 45,
    wasteOverflowPct: 40,
    smartBinsTotal: 45,
    smartBinsFull: 12,
    trafficSpeedKmh: 48,
    trafficCongestionLevel: "low",
    clinicRespiratoryIntakes: 8,
    clinicOccupancyPct: 52,
    airQualityPm25: 38,
    smartGridLoadMwh: 45
  },
  {
    ward: "Ward 4 (Riverside)",
    floodRisk: 68,
    waterLevelM: 1.62,
    waterLevelChangeMPerHour: 0.12,
    soilSaturationPct: 89,
    wasteOverflowPct: 48,
    smartBinsTotal: 60,
    smartBinsFull: 22,
    trafficSpeedKmh: 35,
    trafficCongestionLevel: "medium",
    clinicRespiratoryIntakes: 12,
    clinicOccupancyPct: 64,
    airQualityPm25: 42,
    smartGridLoadMwh: 68
  },
  {
    ward: "Ward 7 (Market Sq.)",
    floodRisk: 30,
    waterLevelM: 0.72,
    waterLevelChangeMPerHour: 0.02,
    soilSaturationPct: 52,
    wasteOverflowPct: 82,
    smartBinsTotal: 80,
    smartBinsFull: 66,
    trafficSpeedKmh: 24,
    trafficCongestionLevel: "high",
    clinicRespiratoryIntakes: 14,
    clinicOccupancyPct: 58,
    airQualityPm25: 55,
    smartGridLoadMwh: 52
  },
  {
    ward: "Ward 9 (Industrial East)",
    floodRisk: 42,
    waterLevelM: 0.95,
    waterLevelChangeMPerHour: 0.04,
    soilSaturationPct: 68,
    wasteOverflowPct: 35,
    smartBinsTotal: 50,
    smartBinsFull: 8,
    trafficSpeedKmh: 32,
    trafficCongestionLevel: "medium",
    clinicRespiratoryIntakes: 28,
    clinicOccupancyPct: 78,
    airQualityPm25: 142,
    smartGridLoadMwh: 88
  },
  {
    ward: "Ward 12 (Business District)",
    floodRisk: 22,
    waterLevelM: 0.52,
    waterLevelChangeMPerHour: -0.01,
    soilSaturationPct: 38,
    wasteOverflowPct: 58,
    smartBinsTotal: 90,
    smartBinsFull: 42,
    trafficSpeedKmh: 42,
    trafficCongestionLevel: "low",
    clinicRespiratoryIntakes: 10,
    clinicOccupancyPct: 48,
    airQualityPm25: 45,
    smartGridLoadMwh: 120
  }
];

/**
 * Fetch live telemetric readings from BigQuery database.
 * Ready to be swapped with a real `google-cloud/bigquery` connection.
 */
export async function queryBigQueryTelemetry(): Promise<TelemetryReading[]> {
  console.log("📊 [BigQueryService] Fetching active telemetry database table from BigQuery client...");
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 100));
  return [...baseTelemetry];
}

/**
 * Generate mathematical forecasting predictions based on active telemetry trends.
 */
export function generatePredictiveTrend(
  baseValue: number, 
  volatility: number, 
  drift: number, 
  steps = 7
): ChartDataPoint[] {
  const result: ChartDataPoint[] = [];
  let currentValue = baseValue;
  
  const now = new Date();
  
  for (let i = 0; i < steps; i++) {
    const forecastDate = new Date(now.getTime() + i * 4 * 60 * 60 * 1000); // 4-hour intervals
    const timeStr = `${String(forecastDate.getHours()).padStart(2, '0')}:00`;
    
    // Simple mathematical drift model: Value_t = Value_t-1 + Drift + Random Noise
    const change = drift + (Math.random() - 0.45) * volatility;
    currentValue = Math.max(0, currentValue + change);
    
    const baseline = baseValue + (i * drift * 0.5);
    const prediction = currentValue + (drift * 1.2) + (Math.random() * volatility * 0.5);

    result.push({
      time: timeStr,
      value: Math.round(currentValue * 10) / 10,
      prediction: Math.round(prediction * 10) / 10,
      baseline: Math.round(baseline * 10) / 10
    });
  }
  
  return result;
}

/**
 * Fetch historical chart arrays for custom metrics.
 */
export async function fetchHistoricalTrends(metric: string): Promise<any> {
  console.log(`📊 [BigQueryService] Querying historical trend summaries for metric: ${metric}`);
  
  switch (metric) {
    case "flood":
      return generatePredictiveTrend(1.2, 0.4, 0.15);
    case "waste":
      return generatePredictiveTrend(65, 12, 4);
    case "health":
      return generatePredictiveTrend(24, 6, 2);
    case "traffic":
      return generatePredictiveTrend(32, 8, -1.5);
    default:
      return generatePredictiveTrend(50, 10, 0);
  }
}
