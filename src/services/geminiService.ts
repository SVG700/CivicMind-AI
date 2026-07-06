import { GoogleGenAI } from "@google/genai";

let genaiInstance: any = null;

// Initialize the Gemini client securely
function getGeminiClient(): any {
  if (genaiInstance) return genaiInstance;
  
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    console.warn("⚠️ [GeminiService] GEMINI_API_KEY environment variable is not defined. Platform is operating in simulated mode.");
    return null;
  }
  
  try {
    genaiInstance = new GoogleGenAI({ apiKey });
    return genaiInstance;
  } catch (error) {
    console.error("❌ [GeminiService] Failed to initialize GoogleGenAI SDK:", error);
    return null;
  }
}

/**
 * Call Google Gemini model with system instructions, returning structured JSON response.
 */
export async function callGemini(prompt: string, systemInstruction?: string, model = "gemini-2.5-flash"): Promise<string> {
  const client = getGeminiClient();
  
  if (!client) {
    // Return mock generator output matching the schema of our OrchestratedDecision
    return simulateAgentDecision(prompt);
  }

  try {
    const response = await client.models.generateContent({
      model: model,
      contents: prompt,
      config: {
        systemInstruction: systemInstruction || "You are a Decision Intelligence AI Assistant representing CivicMind AI.",
        responseMimeType: "application/json",
        temperature: 0.2,
      }
    });

    if (!response || !response.text) {
      throw new Error("Empty text returned from Gemini API");
    }

    return response.text;
  } catch (error) {
    console.error(`❌ [GeminiService] API generation failed for model ${model}:`, error);
    // Fallback to simulation to guarantee system stability
    return simulateAgentDecision(prompt);
  }
}

/**
 * Mock generator for fallback simulated intelligence
 */
function simulateAgentDecision(prompt: string): string {
  const lowerPrompt = prompt.toLowerCase();
  
  let summary = "The multi-agent system completed the analysis of current telemetry. Safe thresholds are registered across monitored sectors.";
  let insights = [
    "No immediate actions required for high-risk alerts.",
    "Sensor connectivity stands at 99.4%."
  ];
  let riskAnalysis: {
    floodRisk: number;
    wasteIndex: number;
    healthcareAnomaly: boolean;
    trafficCongestionLevel: "low" | "medium" | "high";
    criticalFactor: string;
  } = {
    floodRisk: 15,
    wasteIndex: 42,
    healthcareAnomaly: false,
    trafficCongestionLevel: "low",
    criticalFactor: "Weather remains sunny with normal commercial traffic."
  };
  let recommendations: Array<{
    id: number;
    action: string;
    priority: "high" | "medium" | "low";
    ward: string;
    evidence: string;
    agentContribution: string;
    dataSources: string[];
    confidence: number;
  }> = [
    {
      id: 1,
      action: "Maintain standard sensor monitoring schedules.",
      priority: "low",
      ward: "All Wards",
      evidence: "Live sensors show parameters within baseline margins.",
      agentContribution: "Data Agent / Forecast Agent",
      dataSources: ["IoT Weather Station System"],
      confidence: 99
    }
  ];
  let evidence = "Standard telemetry readings show dry weather, clear grids, and normal traffic.";
  let confidence = 95;
  let nextActions = ["Schedule automated daily telemetry check", "Inspect smart bin batteries in Ward 1"];

  // Custom responses matching prompt variables
  if (lowerPrompt.includes("flood") || lowerPrompt.includes("rain") || lowerPrompt.includes("water")) {
    summary = "A critical flood risk of 85% is detected in Ward 4 (Riverside Zone) due to elevated upstream reservoir discharge flows matching 480 m³/s and high soil saturation at 94%. Live canal sensors verify levels rising at 12cm/hr under a rain projection of 12mm/hr. This creates an imminent threat of waterlogging at Substation E-12. Immediate response actions must prioritize deploying sandbag barriers along block 4B, positioning diesel pumps, and rerouting local transit away from underpasses.";
    insights = [
      "Soil saturation index is at 94%, meaning 0% water absorption headroom.",
      "Hourly water level rise at canal sensor FL-409 is measured at 12cm/hr.",
      "Precipitation is forecasted to continue at 12mm/hr for another 6 hours."
    ];
    riskAnalysis = {
      floodRisk: 85,
      wasteIndex: 35,
      healthcareAnomaly: false,
      trafficCongestionLevel: "medium" as const,
      criticalFactor: "Upstream dam release and saturated soil layers in Ward 4."
    };
    recommendations = [
      {
        id: 1,
        action: "Deploy 4 industrial diesel pumps to Ward 4 Low-Point Basin immediately.",
        priority: "high" as const,
        ward: "Ward 4 (Riverside)",
        evidence: "Upstream canal sensors show levels exceeding safe margins by 1.88m, rising at 12cm/hr.",
        agentContribution: "Recommendation Agent / Data Agent",
        dataSources: ["Water Level Sensors FL-401 to FL-420", "Meteorological Live API"],
        confidence: 94
      },
      {
        id: 2,
        action: "Deploy sandbag barriers along Canal Road (Sector 4B).",
        priority: "high" as const,
        ward: "Ward 4 (Riverside)",
        evidence: "Satellite contour scans report bank erosion at block 4B.",
        agentContribution: "Vision Agent",
        dataSources: ["Satellite Sentinel Telemetry Feed"],
        confidence: 88
      },
      {
        id: 3,
        action: "Reroute public transit routes away from the Riverside underpass.",
        priority: "medium" as const,
        ward: "Sector 3 (Metro Highway)",
        evidence: "Underpass topography indicates a high waterlogging hazard between 02:00 AM and noon tomorrow.",
        agentContribution: "Recommendation Agent",
        dataSources: ["Topography Contour Charts", "Transit Route Maps"],
        confidence: 91
      }
    ];
    evidence = "Canal sensor FL-409 reading 1.88m (normal: 0.8m) rising at 12cm/hr. Upstream satellite precipitation gauges verify a record 82mm catchment index.";
    confidence = 94;
    nextActions = [
      "Download Ward 4 Emergency Action Briefing PDF",
      "Authorize Mobile Alert Dispatch to Ward 4 Residents",
      "Allocate $45k contingency funds for flood response"
    ];
  } else if (lowerPrompt.includes("waste") || lowerPrompt.includes("overflow") || lowerPrompt.includes("trash")) {
    summary = "A critical sanitation warning is active for Ward 7 (Market Square) with the waste index registering at 92%. The peak commercial traffic from the local Street Fair has increased public litter output to 2.4x the standard baseline, triggering overflow alarms in 14 smart bins. Additionally, vehicle maintenance delays in Ward 12 have left 6 commercial collection hubs overdue. Immediate dispatch of auxiliary sanitation teams is required to restore corridor hygiene and prevent health compliance hazards.";
    insights = [
      "Waste volume in Ward 7 is 2.4x the standard weekday baseline.",
      "14 smart-bin sensor alerts verified via IoT network at >90% capacity.",
      "Ward 12 has 6 smart bins that missed their Thursday pickup due to vehicle breakdown."
    ];
    riskAnalysis = {
      floodRisk: 12,
      wasteIndex: 92,
      healthcareAnomaly: false,
      trafficCongestionLevel: "low" as const,
      criticalFactor: "Foot traffic at local festival and missed pickup runs in Ward 12."
    };
    recommendations = [
      {
        id: 1,
        action: "Authorize 2 reserve sanitation trucks for Ward 7 starting 06:30 AM.",
        priority: "high" as const,
        ward: "Ward 7 (Market Sq.)",
        evidence: "Commercial junctions 7A and 7D report >92% fill indices with visual spillover.",
        agentContribution: "Recommendation Agent / Vision Agent",
        dataSources: ["Smart Bin Fill Sensors", "Street Traffic Camera Feeds"],
        confidence: 97
      },
      {
        id: 2,
        action: "Reschedule missed Ward 12 commercial pickups.",
        priority: "medium" as const,
        ward: "Ward 12 (Business District)",
        evidence: "Sensors in the business park indicate trash storage at 84% capacity.",
        agentContribution: "Data Agent",
        dataSources: ["Smart Bin Fill Sensors"],
        confidence: 95
      }
    ];
    evidence = "Smart-bin IoT network logs 18 bins overflowing (>90% capacity). Street cameras verify trash piles at Market Square.";
    confidence = 97;
    nextActions = [
      "Approve Supplementary Dispatch for Ward 7",
      "Send Notification to Sanitation Crew Manager",
      "Reroute Truck 08 and Truck 14 for 06:00 AM pickup"
    ];
  } else if (lowerPrompt.includes("health") || lowerPrompt.includes("hospital") || lowerPrompt.includes("disease") || lowerPrompt.includes("clinic")) {
    summary = "An active public health anomaly is flagged for Ward 9 (Industrial East) following an 18% surge in acute respiratory clinic intakes over a rolling 48-hour period. Air quality telemetry confirms PM2.5 particulate concentrations peaked at a hazardous 142 µg/m³ near factory site 4, well above safety thresholds. Prevailing wind vectors suggest dust drafts are moving west toward residential zones in Ward 7. Outpatient clinic staffing adjustments and air warning relays are recommended.";
    insights = [
      "East Sector clinics report 35 respiratory cases compared to a baseline of 12.",
      "PM2.5 sensor AQ-902 registers 142 µg/m³ near the industrial park, exceeding WHO standards.",
      "Wind models predict particulate draft moving west towards residential Ward 7."
    ];
    riskAnalysis = {
      floodRisk: 10,
      wasteIndex: 40,
      healthcareAnomaly: true,
      trafficCongestionLevel: "medium" as const,
      criticalFactor: "Industrial micro-dust spike triggering respiratory distress clusters."
    };
    recommendations = [
      {
        id: 1,
        action: "Staff East Sector outpatient clinics for weekend respiratory surges.",
        priority: "high" as const,
        ward: "Ward 9 (Industrial East)",
        evidence: "Hospital database entries indicate a rolling 3-day uptick in respiratory visits.",
        agentContribution: "Data Agent / Forecast Agent",
        dataSources: ["Local Hospital EMR Intakes Database", "Air Quality Telemetry System"],
        confidence: 90
      },
      {
        id: 2,
        action: "Issue localized warning alert to citizens within Ward 9.",
        priority: "medium" as const,
        ward: "Ward 9 (Industrial East)",
        evidence: "PM2.5 levels remain at unhealthy thresholds (142 µg/m³).",
        agentContribution: "Notification Agent",
        dataSources: ["Air Quality Sensor AQ-902"],
        confidence: 95
      }
    ];
    evidence = "Clinic logs verify 35 patient visits matching respiratory codes. Outdoor particulate sensors read 142 µg/m³ PM2.5 (danger zone).";
    confidence = 92;
    nextActions = [
      "Activate Hospital Surge Staffing Protocols",
      "Broadcast Air Safety Warning to Ward 9 Residents",
      "Issue Inspection Request for Industrial Site 4"
    ];
  } else if (lowerPrompt.includes("resource") || lowerPrompt.includes("emergency") || lowerPrompt.includes("deploy")) {
    summary = "Resource optimization indicates high-priority dispatches must target Ward 4 Riverside Bridge to clear a severe tree-log blockage damming the canal and accelerating local flooding.";
    insights = [
      "River level difference across the bridge is 68cm, verifying a major structural block.",
      "Substation E-12 in Ward 12 is at risk of water logging, potentially cutting power to 14,000 residents."
    ];
    riskAnalysis = {
      floodRisk: 80,
      wasteIndex: 30,
      healthcareAnomaly: false,
      trafficCongestionLevel: "high" as const,
      criticalFactor: "Riverside Bridge debris choke and electrical substation exposure."
    };
    recommendations = [
      {
        id: 1,
        action: "Deploy Hydraulic Crane Truck to Riverside Bridge.",
        priority: "high" as const,
        ward: "Ward 4 (Riverside)",
        evidence: "Drone camera feeds show a 12-meter log blockage wedged in bridge span 3.",
        agentContribution: "Vision Agent / Recommendation Agent",
        dataSources: ["Drone Video Live Stream Feed"],
        confidence: 96
      },
      {
        id: 2,
        action: "Dispatch 150 sandbags and 1 pump team to Substation E-12.",
        priority: "high" as const,
        ward: "Ward 12 (Business District)",
        evidence: "Water accumulation is 12cm away from the electrical gear housing boundary.",
        agentContribution: "Recommendation Agent",
        dataSources: ["Substation E-12 Water Level Sensors"],
        confidence: 91
      }
    ];
    evidence = "Crane truck and logistics assets are available in local yard. Substation water sensor confirms encroachment index at 88%.";
    confidence = 95;
    nextActions = [
      "Dispatch Crane Crew to Riverside Bridge",
      "Send Substation Protection Team",
      "Issue Resident Telemetry Safety Warning"
    ];
  } else if (lowerPrompt.includes("traffic") || lowerPrompt.includes("congestion") || lowerPrompt.includes("gridlock") || lowerPrompt.includes("transit")) {
    summary = "A severe traffic gridlock alert is active for the Ward 7 Market Square corridor. Average transit speeds have dropped from a baseline of 48 km/h to just 24 km/h due to delivery trucks double-parking and blocking lanes near intersection 7C. Live camera telemetry shows vehicle queues extending 450 meters. Real-time routing recommendations advise immediate traffic signal adjustments (extending green phase cycles) and parking enforcement dispatches to clear the corridor bottlenecks.";
    insights = [
      "Average vehicle transit speed has dropped from 48 km/h baseline to 24 km/h.",
      "Visual camera feeds verify three major gridlock queues at intersection 7C.",
      "Forecast models predict intersection clearance times will exceed 2.5 hours if unmanaged."
    ];
    riskAnalysis = {
      floodRisk: 10,
      wasteIndex: 50,
      healthcareAnomaly: false,
      trafficCongestionLevel: "high" as const,
      criticalFactor: "Delivery truck parking obstruction at Commercial Corridor 7C."
    };
    recommendations = [
      {
        id: 1,
        action: "Adjust smart traffic signal green phase duration on Commercial Avenue.",
        priority: "high" as const,
        ward: "Ward 7 (Market Sq.)",
        evidence: "Vehicle queue length verified at 450 meters by sensor TS-701.",
        agentContribution: "Recommendation Agent / Data Agent",
        dataSources: ["Smart Traffic Sensors", "Signal Timing Controller API"],
        confidence: 94
      },
      {
        id: 2,
        action: "Dispatch parking enforcement to clear double-parked vans at intersection 7C.",
        priority: "medium" as const,
        ward: "Ward 7 (Market Sq.)",
        evidence: "Camera feeds identify a commercial delivery van blocking the right-turn lane.",
        agentContribution: "Vision Agent",
        dataSources: ["Market Sq. Traffic CCTV Feed"],
        confidence: 90
      }
    ];
    evidence = "Traffic speed sensor TS-701 registers 24 km/h speed threshold violation. Visual validation confirms obstruction.";
    confidence = 93;
    nextActions = [
      "Acknowledge Traffic Alert Dispatch",
      "Deploy Traffic Warden Team",
      "Update Highway Dynamic Signage Messages"
    ];
  } else if (lowerPrompt.includes("energy") || lowerPrompt.includes("power") || lowerPrompt.includes("grid") || lowerPrompt.includes("electricity")) {
    summary = "Smart grid telemetry flags a critical load reading of 120 MWh in Ward 12 (Business District), exceeding safe load capacity by 22% due to peak commercial cooling demand. Aerial infrared scans confirm elevated heating (78°C) in main Substation E-12 transformer block B. Demand outlooks project a peak load of 126 MWh over the next 4 hours. Immediate demand-response thermostat overrides and auxiliary solar battery storage connection are required to stabilize the grid.";
    insights = [
      "Smart grid demand is currently at 120 MWh, showing a 22% spike above baseline.",
      "Thermal scans indicate transformer block B core temp is at 78°C.",
      "48-hour outlook projects load peaking at 126 MWh due to high temperature predictions."
    ];
    riskAnalysis = {
      floodRisk: 10,
      wasteIndex: 30,
      healthcareAnomaly: false,
      trafficCongestionLevel: "low" as const,
      criticalFactor: "High HVAC cooling demand in commercial office towers under hot conditions."
    };
    recommendations = [
      {
        id: 1,
        action: "Issue demand-response thermostat adjustment commands to commercial office towers.",
        priority: "high" as const,
        ward: "Ward 12 (Business District)",
        evidence: "Current load readings indicate grid strain exceeding threshold margins.",
        agentContribution: "Recommendation Agent / Data Agent",
        dataSources: ["Substation Load Telemetry", "Commercial Building Management Interfaces"],
        confidence: 92
      },
      {
        id: 2,
        action: "Activate local solar battery storage arrays in Ward 12 Sector B.",
        priority: "medium" as const,
        ward: "Ward 12 (Business District)",
        evidence: "Auxiliary backup systems are required to absorb peak load demands.",
        agentContribution: "Recommendation Agent",
        dataSources: ["Solar Storage Battery Registers", "Peak Load Forecast Modules"],
        confidence: 90
      }
    ];
    evidence = "Smart grid telemetry shows a peak of 120 MWh load. Thermal imaging registers peak heating alerts at Substation E-12.";
    confidence = 91;
    nextActions = [
      "Issue Commercial Demand Response Request",
      "Connect Solar Reserve Storage to Grid",
      "Throttle Streetlight Luminosity in Commercial Zone"
    ];
  } else if (lowerPrompt.includes("summary") || lowerPrompt.includes("status") || lowerPrompt.includes("today")) {
    summary = "Civic status summary: Ward 4 has a critical flood risk (85%, river level at 1.88m), Ward 7 has a high waste fill index (92% due to Market Street Fair), and Ward 9 has an active clinic respiratory uptick (18%). All other wards are nominal.";
    insights = [
      "Canal sensor FL-409 exceeded the 1.8m risk threshold.",
      "Smart-bin IoT network logs 18 bins overflowing in Ward 7.",
      "PM2.5 sensor AQ-902 registers a high micro-dust index of 142 µg/m³ in Ward 9."
    ];
    riskAnalysis = {
      floodRisk: 85,
      wasteIndex: 92,
      healthcareAnomaly: true,
      trafficCongestionLevel: "medium" as const,
      criticalFactor: "Concurrent river flow surge, commercial waste peaks, and local air degradation."
    };
    recommendations = [
      {
        id: 1,
        action: "Activate the Emergency Command Center protocols.",
        priority: "high" as const,
        ward: "Command HQ",
        evidence: "3 separate municipal sectors report threshold warnings concurrently.",
        agentContribution: "Report Agent / Recommendation Agent",
        dataSources: ["All IoT System Feeds"],
        confidence: 98
      }
    ];
    evidence = "Platform registers 3 high-priority sensor threshold alarms across flood, waste, and air quality networks.";
    confidence = 96;
    nextActions = [
      "Send Broadcast Brief to City Commissioner",
      "Open Emergency Comms Channel",
      "Review Live Telemetry Feed Dashboard"
    ];
  }

  return JSON.stringify({
    summary,
    insights,
    riskAnalysis,
    recommendations,
    evidence,
    confidence,
    nextActions
  });
}
