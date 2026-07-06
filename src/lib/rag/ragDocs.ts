import { RAGDocument } from "@/types";

export const ragDocuments: RAGDocument[] = [
  {
    id: "doc-01",
    title: "Ward 4 Flood Inundation & Dam Release Protocol",
    content: "Emergency runoff guidelines for Riverside Zone (Ward 4). Whenever upstream dam discharge exceeds 400 m³/s, the river canal level sensor FL-409 must be monitored. If levels exceed the 1.8m risk threshold and soil saturation exceeds 85%, there is an imminent flooding risk. Mitigations: Deploy sandbag barriers along Canal Road block 4B, mobilize 4 industrial diesel pumps to the low-point catchment basin, and reroute public transit routes away from the low-lying underpass at Riverside Drive.",
    category: "flood",
    source: "Municipal Emergency Handbook v4.2",
    date: "2026-03-12"
  },
  {
    id: "doc-02",
    title: "Market Square & Commercial Waste Collection Mandate",
    content: "Sanitation regulations specify that commercial junctions in Ward 7 (Market Square) and Ward 12 (Business District) must be cleared immediately when smart bin capacity readings register above 80%. When a street festival or fair is held in Ward 7, foot traffic increases waste output by 2.4x baseline. Emergency routing rules require dispatching 2 reserve sanitation trucks to Ward 7 Route B at 06:30 AM and scheduling missed pickups to prevent litter overflows.",
    category: "waste",
    source: "Sanitation Logistics Directive",
    date: "2026-01-18"
  },
  {
    id: "doc-03",
    title: "Air Quality PM2.5 and Epidemiological Alert Guide",
    content: "Historical healthcare records show a direct correlation between industrial PM2.5 spikes and acute respiratory clinic visits in Ward 9 (Industrial East). When PM2.5 readings exceed 100 µg/m³, local clinics experience an average 18% surge in patient admissions within 48 hours. Directives: Staff outpatient clinics in East Sector for surge volumes, prepare air quality warning dispatches to residents in downwind Ward 7, and issue industrial site inspection audits.",
    category: "health",
    source: "Municipal Public Health Registry",
    date: "2025-11-04"
  },
  {
    id: "doc-04",
    title: "Riverside Bridge Debris Clearance Protocol",
    content: "The main Riverside Bridge arch in Ward 4 acts as a bottleneck during high river runoff. Falling logs and debris routinely wedge in bridge span 3, damming river flow and increasing local levels by 8cm/hour. This directly threatens the nearby Substation E-12 in Ward 12. Actions: Deploy Hydraulic Crane Truck to Riverside Bridge within 2 hours of visual confirmation. Secure Substation E-12 with 150 sandbags and 1 reserve pump team.",
    category: "logistics",
    source: "Emergency Civil Operations Manual",
    date: "2026-04-09"
  },
  {
    id: "doc-05",
    title: "Commercial Corridor Traffic Congestion & Gridlock Protocol",
    content: "Traffic and municipal transit congestion guidelines for Ward 7 (Market Square) and Ward 12 (Business District). When average vehicle speed registers below 25 km/h along main commercial avenues (corridors 7C or 12A), a congestion gridlock alarm is triggered. Mitigations: Adjust smart traffic signal timing patterns to increase green phase duration on main avenues by 30 seconds, deploy traffic safety officers to intersection 7C, and display diversion warnings on dynamic overhead signs.",
    category: "traffic",
    source: "Municipal Transit Authority Regulations",
    date: "2026-02-14"
  },
  {
    id: "doc-06",
    title: "Smart Grid Load Management & Energy Conservation Directive",
    content: "Energy utility and electrical grid guidelines. Ward 12 (Business District) smart grid registers peak loads above 100 MWh during summer heatwaves and peak business hours. If grid load exceeds 110 MWh, brownout prevention protocols are initiated. Mitigations: Request commercial office towers to adjust HVAC thermostats to 24°C, activate auxiliary local solar storage batteries in Sector 12B, and throttle municipal streetlights in non-critical zones to 60% luminosity.",
    category: "energy",
    source: "Department of Energy & Utilities Standard",
    date: "2026-05-19"
  }
];
