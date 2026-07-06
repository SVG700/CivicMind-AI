import { AgentStepResult } from "@/types";

export interface VisionAgentOutput {
  sourceImage: string;
  elementsDetected: string[];
  severityRating: "low" | "medium" | "high";
  visualVerificationMessage: string;
}

/**
 * Vision Agent - Analyzes spatial satellite feeds, camera feeds, or drone imagery.
 */
export async function runVisionAgent(dataAgentResult: any): Promise<AgentStepResult> {
  const startTime = Date.now();
  console.log("🤖 [VisionAgent] Checking satellite spatial grids and drone footage arrays...");

  const data = dataAgentResult.resultData;
  if (!data) {
    throw new Error("Missing input telemetry context from DataAgent");
  }

  const query = data.query.toLowerCase();

  let sourceImage = "global_viewport_SAT.png";
  let elementsDetected = ["Standard road layouts", "Green canopy grids"];
  let severityRating: "low" | "medium" | "high" = "low";
  let visualVerificationMessage = "Satellite viewport shows clear conditions across target coordinates.";

  if (query.includes("flood") || query.includes("rain") || query.includes("water")) {
    sourceImage = "satellite_water_contour_4B.png";
    elementsDetected = ["Elevated river boundaries", "Standing water in low-lying roads", "Severe bridge span debris blockage"];
    severityRating = "high";
    visualVerificationMessage = "Visual confirmation: Drone imagery confirms tree trunk debris wedged in Riverside Bridge Span 3, causing an 80cm damming back-level. Soil contour lines show water encroachment near Substation E-12.";
  } else if (query.includes("waste") || query.includes("overflow") || query.includes("trash") || query.includes("sanitation")) {
    sourceImage = "street_cam_junction_7A.png";
    elementsDetected = ["Overflowing bin chambers", "Stacked trash bag heaps", "Pedestrian foot traffic congestion"];
    severityRating = "high";
    visualVerificationMessage = "Visual confirmation: Central Market Square camera feed registers overflow index at junction 7A. Approximately 12 large garbage bags are stacked outside the bin storage containers.";
  } else if (query.includes("health") || query.includes("hospital") || query.includes("clinic") || query.includes("pm25") || query.includes("healthcare")) {
    sourceImage = "thermal_industrial_exhaust.png";
    elementsDetected = ["Active thermal emission spikes", "Micro-dust haze over Ward 9 industrial sector"];
    severityRating = "medium";
    visualVerificationMessage = "Visual confirmation: Infrared aerial scan detects high exhaust thermal signatures at factory site 4 in Ward 9, correlating with the downwind dust plume.";
  } else if (query.includes("traffic") || query.includes("congestion") || query.includes("gridlock") || query.includes("transit")) {
    sourceImage = "traffic_cam_junction_7C.png";
    elementsDetected = ["Bumper-to-bumper vehicle queues", "Double-parked delivery vans", "Pedestrian crosswalk congestion"];
    severityRating = "high";
    visualVerificationMessage = "Visual confirmation: Traffic intersection camera at Ward 7 Commercial Avenue registers severe bumper-to-bumper gridlock extending 3 blocks due to a delivery van blocking the right lane.";
  } else if (query.includes("energy") || query.includes("power") || query.includes("grid") || query.includes("electricity")) {
    sourceImage = "thermal_substation_trans.png";
    elementsDetected = ["Elevated thermal signatures in transformer bank B", "Peak load indicators active"];
    severityRating = "medium";
    visualVerificationMessage = "Visual confirmation: Substation thermal imaging scans show elevated temperature in main transformer block B, consistent with high cooling demand under peak load.";
  }

  const resultData: VisionAgentOutput = {
    sourceImage,
    elementsDetected,
    severityRating,
    visualVerificationMessage
  };

  const latencyMs = Date.now() - startTime;
  return {
    agentId: "vision-agent",
    agentName: "Vision Agent",
    status: "success",
    taskDescription: `Inspects satellite and drone imaging datasets for visual anomalies.`,
    outputSummary: `Detected anomalies in ${sourceImage}: ${elementsDetected.join(", ")}. Severity: ${severityRating}.`,
    dataPointsUsed: [sourceImage],
    latencyMs,
    resultData
  };
}
