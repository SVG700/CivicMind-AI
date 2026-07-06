export interface KPIItem {
  id: string;
  name: string;
  value: string | number;
  change: string;
  trend: "up" | "down" | "neutral";
  status: "critical" | "warning" | "success" | "info";
  description: string;
}

export interface AlertItem {
  id: string;
  title: string;
  message: string;
  priority: "high" | "medium" | "low";
  category: "flood" | "waste" | "traffic" | "health" | "energy";
  timestamp: string;
  ward: string;
  read: boolean;
}

export interface AgentState {
  id: string;
  name: string;
  role: string;
  status: "idle" | "working" | "success" | "error";
  activity: string;
  currentTask: string;
  progress: number;
  result: string | null;
  icon: string;
}

export interface ChartDataPoint {
  time: string;
  value: number;
  prediction?: number;
  baseline?: number;
}

export const initialKPIs: KPIItem[] = [
  {
    id: "active-alerts",
    name: "Active Alerts",
    value: 12,
    change: "+4 high-priority today",
    trend: "up",
    status: "critical",
    description: "Requires immediate operational deployment"
  },
  {
    id: "flood-risk",
    name: "Flood Risk Index",
    value: "68%",
    change: "+14% vs yesterday",
    trend: "up",
    status: "warning",
    description: "Based on Ward 4 & 9 water level sensors"
  },
  {
    id: "waste-index",
    name: "Waste Overflow Index",
    value: "82.4",
    change: "7 bin overflows reported",
    trend: "up",
    status: "warning",
    description: "Ward 7 and Ward 12 collections overdue"
  },
  {
    id: "traffic-status",
    name: "Traffic Congestion",
    value: "Medium",
    change: "-5% peak delay times",
    trend: "down",
    status: "success",
    description: "Metro Bypass cleared, North Corridor slow"
  },
  {
    id: "healthcare-alerts",
    name: "Healthcare Uptick",
    value: "3 Wards",
    change: "+18% respiratory reports",
    trend: "up",
    status: "warning",
    description: "Correlated with micro-dust air sensor spike"
  },
  {
    id: "energy-usage",
    name: "Smart Grid Load",
    value: "420 MWh",
    change: "+4% vs historical mean",
    trend: "up",
    status: "info",
    description: "Peak temperature driving AC demand"
  }
];

export const initialAlerts: AlertItem[] = [
  {
    id: "alert-1",
    title: "Critical Water Level Sensor Alert",
    message: "Sensor FL-409 in Ward 4 exceeded the 1.8m risk threshold. Runoff rate is 15cm/hour.",
    priority: "high",
    category: "flood",
    timestamp: "10 mins ago",
    ward: "Ward 4 (Riverside)",
    read: false
  },
  {
    id: "alert-2",
    title: "Severe Waste Accumulation",
    message: "Smart Bin overflow reported at commercial junction 7A in Ward 7. Over 90% capacity.",
    priority: "medium",
    category: "waste",
    timestamp: "24 mins ago",
    ward: "Ward 7 (Market Sq.)",
    read: false
  },
  {
    id: "alert-3",
    title: "Respiratory Clinic Uptick Detected",
    message: "Local clinics in East Sector report an unusual 18% rise in acute respiratory visits.",
    priority: "high",
    category: "health",
    timestamp: "1 hour ago",
    ward: "Ward 9 (Industrial East)",
    read: false
  },
  {
    id: "alert-4",
    title: "Metro Bypass Congestion",
    message: "Major gridlock detected eastbound from Sector 3 exit. Average speed reduced to 12 km/h.",
    priority: "medium",
    category: "traffic",
    timestamp: "2 hours ago",
    ward: "Sector 3 (Metro Highway)",
    read: true
  },
  {
    id: "alert-5",
    title: "Air Quality Degradation",
    message: "PM2.5 levels hit 142 µg/m³ near the industrial park, exceeding normal WHO safety margins.",
    priority: "low",
    category: "health",
    timestamp: "4 hours ago",
    ward: "Ward 9 (Industrial East)",
    read: true
  },
  {
    id: "alert-6",
    title: "Micro-Grid Voltage Sag",
    message: "Substation E-12 registered a temporary 4% voltage dip due to heavy commercial cooling loads.",
    priority: "low",
    category: "energy",
    timestamp: "6 hours ago",
    ward: "Ward 12 (Business District)",
    read: true
  }
];

export const initialAgents: AgentState[] = [
  {
    id: "data-agent",
    name: "Data Agent",
    role: "Retrieval & Ingestion",
    status: "idle",
    activity: "Monitoring live API feeds",
    currentTask: "Awaiting user query...",
    progress: 0,
    result: null,
    icon: "Database"
  },
  {
    id: "forecast-agent",
    name: "Forecast Agent",
    role: "Predictive Analytics",
    status: "idle",
    activity: "Recalculating ML baselines",
    currentTask: "Awaiting data stream...",
    progress: 0,
    result: null,
    icon: "TrendingUp"
  },
  {
    id: "vision-agent",
    name: "Vision Agent",
    role: "Computer Vision & Spatial",
    status: "idle",
    activity: "Awaiting satellite & traffic feeds",
    currentTask: "Idle",
    progress: 0,
    result: null,
    icon: "Eye"
  },
  {
    id: "rec-agent",
    name: "Recommendation Agent",
    role: "Decision Matrix Optimizer",
    status: "idle",
    activity: "Aligning civic policy constraints",
    currentTask: "Awaiting predictions...",
    progress: 0,
    result: null,
    icon: "Lightbulb"
  },
  {
    id: "report-agent",
    name: "Report Agent",
    role: "Executive Summarization",
    status: "idle",
    activity: "Formatting report layouts",
    currentTask: "Awaiting action matrix...",
    progress: 0,
    result: null,
    icon: "FileText"
  },
  {
    id: "notify-agent",
    name: "Notification Agent",
    role: "Alert Dispatch & Triggering",
    status: "idle",
    activity: "Listening on webhooks & SMS relays",
    currentTask: "Monitoring dispatch queues",
    progress: 0,
    result: null,
    icon: "Bell"
  }
];

export const trendData: ChartDataPoint[] = [
  { time: "00:00", value: 34, prediction: 34, baseline: 30 },
  { time: "04:00", value: 42, prediction: 44, baseline: 32 },
  { time: "08:00", value: 65, prediction: 68, baseline: 58 },
  { time: "12:00", value: 78, prediction: 82, baseline: 70 },
  { time: "16:00", value: 85, prediction: 92, baseline: 72 },
  { time: "20:00", value: 71, prediction: 88, baseline: 65 },
  { time: "24:00", value: 50, prediction: 75, baseline: 45 }
];

export const wasteCollectionData = [
  { ward: "Ward 1", collected: 80, pending: 20 },
  { ward: "Ward 4", collected: 65, pending: 35 },
  { ward: "Ward 7", collected: 40, pending: 60 },
  { ward: "Ward 9", collected: 90, pending: 10 },
  { ward: "Ward 12", collected: 55, pending: 45 }
];

export const resourceAllocationData = [
  { name: "Emergency Dispatch", value: 35, color: "#ef4444" },
  { name: "Waste Disposal Trucks", value: 25, color: "#f97316" },
  { name: "Healthcare Response", value: 20, color: "#06b6d4" },
  { name: "Traffic Patrols", value: 20, color: "#3b82f6" }
];

export const communityHealthData = [
  { date: "Mon", respiratory: 12, gastro: 8, fatigue: 15 },
  { date: "Tue", respiratory: 14, gastro: 9, fatigue: 16 },
  { date: "Wed", respiratory: 19, gastro: 11, fatigue: 18 },
  { date: "Thu", respiratory: 24, gastro: 10, fatigue: 14 },
  { date: "Fri", respiratory: 28, gastro: 14, fatigue: 15 },
  { date: "Sat", respiratory: 35, gastro: 18, fatigue: 22 },
  { date: "Sun", respiratory: 42, gastro: 21, fatigue: 26 }
];

export const incidentTimelineData = [
  { name: "Mon", water: 2, waste: 4, traffic: 8, health: 1 },
  { name: "Tue", water: 3, waste: 6, traffic: 12, health: 2 },
  { name: "Wed", water: 5, waste: 8, traffic: 14, health: 3 },
  { name: "Thu", water: 8, waste: 7, traffic: 11, health: 4 },
  { name: "Fri", water: 12, waste: 9, traffic: 15, health: 5 },
  { name: "Sat", water: 15, waste: 11, traffic: 9, health: 7 },
  { name: "Sun", water: 18, waste: 14, traffic: 8, health: 9 }
];

export const mapIncidentPins = [
  { id: 1, lat: 12.9716, lng: 77.5946, label: "Critical Flood Sensor FL-409", type: "flood", intensity: "high", ward: "Ward 4" },
  { id: 2, lat: 12.9856, lng: 77.6056, label: "Smart Bin Overflow (92%)", type: "waste", intensity: "medium", ward: "Ward 7" },
  { id: 3, lat: 12.9596, lng: 77.6216, label: "Severe Respiratory Spike (35 cases)", type: "health", intensity: "high", ward: "Ward 9" },
  { id: 4, lat: 12.9786, lng: 77.6406, label: "Gridlock at East Highway", type: "traffic", intensity: "medium", ward: "Sector 3" },
  { id: 5, lat: 12.9916, lng: 77.5786, label: "Microgrid Peak Stress Substation E-12", type: "energy", intensity: "low", ward: "Ward 12" }
];

export const mockInsights = [
  {
    id: "in-1",
    title: "Predictive Analytics Alert",
    text: "Flood probability in Ward 4 increased by 14% based on upstream rainfall sensors and 12-hour meteorological projections.",
    timestamp: "5 mins ago",
    category: "flood",
    impact: "High Impact"
  },
  {
    id: "in-2",
    title: "Operational Directive",
    text: "Ward 7 requires 2 additional waste collection vehicles by 08:00 AM tomorrow to clear accumulation near Market Square.",
    timestamp: "12 mins ago",
    category: "waste",
    impact: "Medium Impact"
  },
  {
    id: "in-3",
    title: "Epidemiological Warning",
    text: "Healthcare demand expected to rise 22% this weekend in East Sector. Outpatient centers should be staffed for respiratory surge.",
    timestamp: "45 mins ago",
    category: "health",
    impact: "High Impact"
  },
  {
    id: "in-4",
    title: "Grid Optimization Recommendation",
    text: "Commercial cooling demand in Ward 12 is hitting critical peaks. Deploy energy-shedding triggers to warehouse HVAC systems.",
    timestamp: "2 hours ago",
    category: "energy",
    impact: "Low Impact"
  }
];

export const agentQueries = [
  {
    query: "Which areas are at highest flood risk this week?",
    steps: [
      {
        agentId: "data-agent",
        task: "Querying historical runoff indexes and rain gages in Wards 1, 4, 9, and 12.",
        result: "Retrieved upstream sensor data (FL-401 to FL-420) showing elevated saturation rates (89% capacity)."
      },
      {
        agentId: "forecast-agent",
        task: "Simulating flood inundation modeling with 12-hour rainfall forecasting.",
        result: "Identified an 85% probability that Ward 4 (Riverside) water levels exceed 2.0m by Saturday 04:00 AM."
      },
      {
        agentId: "vision-agent",
        task: "Evaluating satellite topographic contour imagery and camera feeds of riverbanks.",
        result: "Confirmed bank erosion in Sector 4B and standing water in low-lying residential roads."
      },
      {
        agentId: "rec-agent",
        task: "Calculating optimal barrier deployment and resident evacuation priorities.",
        result: "Formulated response: Deploy temporary water barriers at Ward 4 canal outlets, reroute bus line 42, and issue low-lying warnings."
      },
      {
        agentId: "report-agent",
        task: "Compiling Civic Emergency Report PDF v1.02.",
        result: "Generated 'Ward 4 Pre-Inundation Mitigations Executive Report' containing site maps, graphs, and action logs."
      },
      {
        agentId: "notify-agent",
        task: "Triggering operational alerts and municipal SMS dispatch protocols.",
        result: "Dispatched High Priority Alert to Ward 4 Emergency Responders and municipal pump coordinators."
      }
    ],
    response: {
      summary: "Ward 4 (Riverside Zone) has a critical flood risk rating of 85% for this coming weekend. Upstream rain gauges show a record 82mm intake, which will crest at the Riverside junction in approximately 14 hours. Ward 9 has a moderate 40% risk, while other wards remain safe.",
      insights: [
        "Upstream reservoir discharge is currently matching peak capacity at 480 m³/s.",
        "Rainfall is projected to continue at 12mm/hour for another 6 hours.",
        "Soil saturation levels in Ward 4 are at 94%, leaving zero absorption buffer."
      ],
      recommendations: [
        "Deploy 4 industrial diesel pumps to Ward 4 Low-Point Basin immediately.",
        "Commence pre-positioning of temporary sandbag barriers along Canal Road (Sector 4B).",
        "Reroute public transit routes away from the underpass at Riverside Drive between 02:00 AM and noon tomorrow."
      ],
      evidence: "River level sensors read 1.88m (normal: 0.8m, threshold: 1.8m) rising at 12cm/hr. Saturation sensors verify ground absorption is exhausted.",
      confidence: 94,
      nextActions: [
        "Download Ward 4 Emergency Action Briefing PDF",
        "Authorize Mobile Alert Dispatch to Ward 4 Residents",
        "Allocate $45k contingency funds for flood response"
      ]
    }
  },
  {
    query: "Which wards need additional waste collection tomorrow?",
    steps: [
      {
        agentId: "data-agent",
        task: "Querying fill-level data from 420 smart bins across all city districts.",
        result: "Identified 18 bins at >90% capacity and 45 bins at >75% capacity, heavily concentrated in Ward 7."
      },
      {
        agentId: "forecast-agent",
        task: "Predicting weekend waste accumulation patterns using historical shopping festival data.",
        result: "Estimated a 45% increase in waste generation in commercial sub-districts due to the local street fair."
      },
      {
        agentId: "vision-agent",
        task: "Reviewing street camera feed snippets at central collection stations.",
        result: "Visual confirmation of stacked garbage bags surrounding the central bin area in Ward 7 Market Square."
      },
      {
        agentId: "rec-agent",
        task: "Optimizing dump truck logistics routing for tomorrow morning.",
        result: "Recommended dispatching 2 extra trucks to Ward 7 (Route B) and 1 truck to Ward 12 (Route F) at 06:00 AM."
      },
      {
        agentId: "report-agent",
        task: "Generating Daily Sanitation Dispatch Schedule.",
        result: "Sanitation Dispatch Sheet v2.04 compiled."
      },
      {
        agentId: "notify-agent",
        task: "Updating dispatch center dashboard and sending driver notifications.",
        result: "Sent SMS route adjustments to Drivers 08 and 14."
      }
    ],
    response: {
      summary: "Wards 7 and 12 require supplementary collection services. Ward 7 is experiencing a high waste index of 92% due to high foot traffic at the Street Fair, while Ward 12 is at 84% near the business park due to delayed mid-week collection.",
      insights: [
        "Waste volume in Ward 7 is 2.4x the standard weekday baseline.",
        "Overloading is causing litter spillover in 4 critical tourist corridors.",
        "Ward 12 has 6 smart bins that missed their Thursday pickup due to vehicle breakdown."
      ],
      recommendations: [
        "Authorize 2 reserve sanitation trucks for Ward 7 starting 06:30 AM.",
        "Reschedule the missed Ward 12 commercial pickups to 08:00 AM.",
        "Deploy temporary mobile containers in the Market Square area for the weekend festival."
      ],
      evidence: "14 smart-bin sensor alerts verified via IoT network. Street cameras confirm overflow at 3 major commercial junctions.",
      confidence: 97,
      nextActions: [
        "Approve Supplementary Dispatch for Ward 7",
        "Send Notification to Sanitation Crew Manager",
        "Reroute Truck 08 and Truck 14 for 06:00 AM pickup"
      ]
    }
  },
  {
    query: "Where should emergency resources be deployed first?",
    steps: [
      {
        agentId: "data-agent",
        task: "Ingesting emergency hotline logs, medical reports, and water levels.",
        result: "Aggregated reports: 2 water blockages in Ward 4, 1 building structural risk in Ward 9, 3 minor road incidents in Sector 3."
      },
      {
        agentId: "forecast-agent",
        task: "Calculating cascading risk potentials (e.g. water risk + power outages).",
        result: "Model shows Ward 4 flooding has a 75% chance of disabling the local power substation, creating high vulnerability."
      },
      {
        agentId: "vision-agent",
        task: "Analyzing drone surveillance footage of Ward 4 bridge.",
        result: "Identified debris blockage at the Riverside arch, causing water backup."
      },
      {
        agentId: "rec-agent",
        task: "Ranking response priority using a life-safety utility model.",
        result: "Priority 1: Ward 4 Bridge Debris Clearing (Heavy Crew). Priority 2: Substation E-12 Flood Wall reinforcement. Priority 3: Sector 3 traffic clearance."
      },
      {
        agentId: "report-agent",
        task: "Drafting Emergency Resource Deployment Plan.",
        result: "Plan approved and pushed to system files."
      },
      {
        agentId: "notify-agent",
        task: "Dispatching telemetry coordinates to public works teams.",
        result: "Dispatched direct response codes to Emergency Engineering Crew."
      }
    ],
    response: {
      summary: "First priority must be given to Ward 4 (Riverside Bridge) to clear a severe log and debris blockage, which is actively damming the river and accelerating local flooding. Second priority is securing Substation E-12 in Ward 12.",
      insights: [
        "Debris blockage is raising local water levels by 8cm per hour.",
        "Flooding of Substation E-12 would cut power to 14,000 residents, including a clinic.",
        "Traffic patrols are currently sufficient to handle the Sector 3 congestion."
      ],
      recommendations: [
        "Deploy the Hydraulic Crane Truck to Riverside Bridge (Ward 4) immediately.",
        "Send 150 sandbags and 1 pump team to Substation E-12.",
        "Issue a localized warning alert to citizens within 500m of the river."
      ],
      evidence: "Visual drone telemetry confirms logs wedged in Bridge Span 3. Upstream level is 1.88m, while downstream is 1.2m, validating a structural bottleneck.",
      confidence: 91,
      nextActions: [
        "Dispatch Crane Crew to Riverside Bridge",
        "Send Substation Protection Team",
        "Issue Resident Telemetry Safety Warning"
      ]
    }
  }
];

export function getQueryResponse(queryText: string) {
  const match = agentQueries.find(
    q => q.query.toLowerCase().includes(queryText.toLowerCase()) || 
         queryText.toLowerCase().includes(q.query.toLowerCase())
  );
  if (match) return match;
  
  // Default dynamic builder for custom queries
  return {
    query: queryText,
    steps: [
      {
        agentId: "data-agent",
        task: `Querying databases and external feeds related to "${queryText}"`,
        result: "Found relevant records in citizen reports, weather stations, and local IoT sensor databases."
      },
      {
        agentId: "forecast-agent",
        task: "Running regression modeling and seasonal trend projections.",
        result: "Calculated 78% probability of increase in activity over the next 48 hours."
      },
      {
        agentId: "vision-agent",
        task: "Analyzing street cameras and satellite photos for geographic markers.",
        result: "Identified active density markers near regional intersections."
      },
      {
        agentId: "rec-agent",
        task: "Evaluating mitigation costs, public safety scores, and logistics.",
        result: "Optimized response: Dispatch targeted resources to center point; send alerts to local teams."
      },
      {
        agentId: "report-agent",
        task: "Generating response brief.",
        result: "Created 'Civic Intelligence Action Brief' for municipal supervisors."
      },
      {
        agentId: "notify-agent",
        task: "Formatting system logs and preparing alerts.",
        result: "Alert queued for dispatcher verification."
      }
    ],
    response: {
      summary: `Analysis of "${queryText}" completed. The primary impact area is Ward 9 and surrounding commercial centers. A medium priority anomaly is active, and recommended mitigations have been routed to field staff.`,
      insights: [
        "Civic sensors indicate a 12% rise in related metrics over the last 6 hours.",
        "Social media and citizen helpline complaints show a minor cluster in Sector 4.",
        "Atmospheric and traffic conditions are currently amplifying the issue."
      ],
      recommendations: [
        "Schedule a localized field review by the ward inspector.",
        "Inform local community boards of the observed data trend.",
        "Ensure regional sensors are calibrated and reporting every 5 minutes."
      ],
      evidence: "Aggregated metrics from 3 local reporting streams. Normal parameters exceeded by 15%.",
      confidence: 82,
      nextActions: [
        `Generate PDF Briefing for "${queryText}"`,
        "Email District Commissioner",
        "Monitor Sensor Feeds for 24 Hours"
      ]
    }
  };
}
