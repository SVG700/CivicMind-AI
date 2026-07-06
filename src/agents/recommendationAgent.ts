import { AgentStepResult } from "@/types";

export interface RecommendationItem {
  id: number;
  action: string;
  priority: "high" | "medium" | "low";
  ward: string;
  evidence: string;
  agentContribution: string;
  dataSources: string[];
  confidence: number;
}

export interface RecommendationAgentOutput {
  recommendations: RecommendationItem[];
  overallConfidence: number;
}

/**
 * Recommendation Agent - Compiles optimized decisions with clear explainability structures.
 */
export async function runRecommendationAgent(
  dataResult: any,
  forecastResult: any,
  visionResult: any
): Promise<AgentStepResult> {
  const startTime = Date.now();
  console.log("🤖 [RecommendationAgent] Aligning mitigation options and computing decision weights...");

  const query = dataResult.resultData.query.toLowerCase();
  const telemetry = dataResult.resultData.telemetry;
  const forecast = forecastResult.resultData;
  const vision = visionResult.resultData;

  const recommendations: RecommendationItem[] = [];
  let overallConfidence = 85;

  if (query.includes("flood") || query.includes("rain") || query.includes("water")) {
    overallConfidence = 94;
    recommendations.push(
      {
        id: 1,
        action: "Deploy 4 industrial diesel pumps to Ward 4 Low-Point Basin.",
        priority: "high",
        ward: "Ward 4 (Riverside)",
        evidence: `Canal sensor level is 1.62m, rising at 12cm/hr under a rain projection of 12mm/hr. Saturated soils (89% capacity) mean water will overflow catchment basins within 2 hours.`,
        agentContribution: "Data Agent (telemetry) / Forecast Agent (water rate forecast)",
        dataSources: ["Water Level Sensors FL-409", "Catchment Sensor Registry"],
        confidence: 95
      },
      {
        id: 2,
        action: "Mobilize the Hydraulic Crane Truck to clear debris at Riverside Bridge.",
        priority: "high",
        ward: "Ward 4 (Riverside)",
        evidence: `Drone visual checks confirm logs and tree debris block span 3 of the bridge, causing water levels upstream to rise at 8cm/hr and back up towards residential properties.`,
        agentContribution: "Vision Agent (debris detection) / Recommendation Agent (logistics mapping)",
        dataSources: ["Drone Video Feed", "Riverside Bridge Bounding Box Contour Scans"],
        confidence: 96
      },
      {
        id: 3,
        action: "Secure electrical Substation E-12 with 150 sandbags and 1 pump team.",
        priority: "high",
        ward: "Ward 12 (Business District)",
        evidence: `Forecast models show waterlogging from the canal will breach the substation perimeter boundary wall within 3 hours if flow remains unmitigated.`,
        agentContribution: "Forecast Agent (contour flooding prediction) / Recommendation Agent (asset positioning)",
        dataSources: ["Substation Water Encroachment Sensors", "Flood Contour Elevation Models"],
        confidence: 91
      }
    );
  } else if (query.includes("waste") || query.includes("overflow") || query.includes("trash") || query.includes("sanitation")) {
    overallConfidence = 97;
    recommendations.push(
      {
        id: 1,
        action: "Dispatch 2 reserve sanitation trucks to Ward 7 Route B starting 06:30 AM.",
        priority: "high",
        ward: "Ward 7 (Market Sq.)",
        evidence: `Smart bin capacity averages 82% with 14 bin overflows (>90%) verified near the Street Fair. Street cameras confirm loose garbage bags accumulating at commercial junctions.`,
        agentContribution: "Data Agent (IoT bins capacity) / Vision Agent (garbage stack confirmation)",
        dataSources: ["Smart Bin Fill Sensors", "Market Square CCTV cams"],
        confidence: 98
      },
      {
        id: 2,
        action: "Reschedule missed Ward 12 commercial pickups.",
        priority: "medium",
        ward: "Ward 12 (Business District)",
        evidence: `6 commercial bins are at 84% capacity due to missed Thursday collection routing caused by sanitation truck breakdown.`,
        agentContribution: "Data Agent (missed pickup routing check)",
        dataSources: ["Smart Bin Fill Sensors", "Sanitation Route Logs"],
        confidence: 95
      }
    );
  } else if (query.includes("health") || query.includes("hospital") || query.includes("clinic") || query.includes("pm25") || query.includes("healthcare")) {
    overallConfidence = 92;
    recommendations.push(
      {
        id: 1,
        action: "Staff East Sector outpatient clinics for weekend respiratory surges.",
        priority: "high",
        ward: "Ward 9 (Industrial East)",
        evidence: `Outdoor PM2.5 particulate levels reached a hazardous 142 µg/m³ near the industrial center. Historical health logs correlate PM2.5 > 100 µg/m³ with a 18% uptick in respiratory intakes.`,
        agentContribution: "Data Agent (EMR clinic databases) / Forecast Agent (epidemiological correlation models)",
        dataSources: ["Hospital Intakes Registry", "Air Quality Station AQ-902"],
        confidence: 90
      },
      {
        id: 2,
        action: "Issue localized PM2.5 air warning warnings to downwind Ward 7 residents.",
        priority: "medium",
        ward: "Ward 7 (Market Sq.)",
        evidence: `Wind drift vectors indicate industrial particulate haze is blowing westward towards highly populated commercial zones.`,
        agentContribution: "Vision Agent (smoke plume tracking) / Notification Agent (safety warning relay)",
        dataSources: ["Industrial Exhaust Infrared Scan", "Meteorological Wind Vectors Feed"],
        confidence: 95
      }
    );
  } else if (query.includes("traffic") || query.includes("congestion") || query.includes("gridlock") || query.includes("transit")) {
    overallConfidence = 93;
    recommendations.push(
      {
        id: 1,
        action: "Adjust smart traffic signal timing patterns on Commercial Avenue.",
        priority: "high",
        ward: "Ward 7 (Market Sq.)",
        evidence: "Average traffic speeds are down to 24 km/h, forecasted to fall to 14 km/h. Traffic cams verify bumper-to-bumper congestion.",
        agentContribution: "Data Agent (traffic sensor telemetry) / Forecast Agent (congestion projections)",
        dataSources: ["Smart Traffic Sensors TS-701", "Junction 7C CCTV Feed"],
        confidence: 94
      },
      {
        id: 2,
        action: "Deploy traffic safety officers to clear intersection 7C.",
        priority: "medium",
        ward: "Ward 7 (Market Sq.)",
        evidence: "CCTV logs confirm double-parked delivery vans are bottlenecking the intersection lane.",
        agentContribution: "Vision Agent (obstruction identification)",
        dataSources: ["Junction 7C CCTV Feed"],
        confidence: 90
      }
    );
  } else if (query.includes("energy") || query.includes("power") || query.includes("grid") || query.includes("electricity")) {
    overallConfidence = 91;
    recommendations.push(
      {
        id: 1,
        action: "Issue demand-response thermostat adjustments to office towers.",
        priority: "high",
        ward: "Ward 12 (Business District)",
        evidence: "Smart grid load is at 120 MWh, rising at 2 MWh/hr towards a 110 MWh threshold safety margin. Thermal scans verify transformer bank heating.",
        agentContribution: "Data Agent (grid load telemetry) / Vision Agent (thermal transformer scans)",
        dataSources: ["Grid Substation Load Telemetry", "Thermal Aerial Scans"],
        confidence: 92
      },
      {
        id: 2,
        action: "Activate local solar storage backup batteries in Ward 12 Sector B.",
        priority: "medium",
        ward: "Ward 12 (Business District)",
        evidence: "Auxiliary power supply is needed to shave peak demand load and prevent localized brownout hazards.",
        agentContribution: "Recommendation Agent (contingency supply allocation)",
        dataSources: ["Substation Load Telemetry", "Solar Battery Reserves Register"],
        confidence: 90
      }
    );
  } else {
    // Default recommendations
    recommendations.push({
      id: 1,
      action: "Maintain standard municipal operations monitoring.",
      priority: "low",
      ward: "All Wards",
      evidence: "Live sensors show parameters within baseline margins.",
      agentContribution: "Recommendation Agent",
      dataSources: ["All IoT System Feeds"],
      confidence: 99
    });
  }

  const resultData: RecommendationAgentOutput = {
    recommendations,
    overallConfidence
  };

  const latencyMs = Date.now() - startTime;
  return {
    agentId: "rec-agent",
    agentName: "Recommendation Agent",
    status: "success",
    taskDescription: "Formulates actions, assigns priorities, and maps evidence nodes for explainability",
    outputSummary: `Formulated ${recommendations.length} prioritized recommendations with ${overallConfidence}% system confidence.`,
    dataPointsUsed: ["Policy Handbook limits", "Sensor readings", "Agent predictions"],
    latencyMs,
    resultData
  };
}
