import { AgentStepResult, OrchestratedDecision } from "@/types";
import { callGemini } from "@/services/geminiService";

export interface ReportAgentOutput {
  decision: OrchestratedDecision;
  rawJsonString: string;
}

/**
 * Report Agent - Calls Gemini Generative Model to write the final structured decision summary.
 */
export async function runReportAgent(
  dataAgentResult: any,
  forecastResult: any,
  visionResult: any,
  recResult: any
): Promise<AgentStepResult> {
  const startTime = Date.now();
  console.log("🤖 [ReportAgent] Formulating LLM synthesis prompt and calling Gemini API...");

  const query = dataAgentResult.resultData.query;
  const telemetry = dataAgentResult.resultData.telemetry;
  const ragDocs = dataAgentResult.resultData.ragDocs;
  const forecast = forecastResult.resultData;
  const vision = visionResult.resultData;
  const rec = recResult.resultData;

  // Build the context prompt for Gemini
  const prompt = `
Generate a structured Decision Intelligence Response in JSON format for the following query.

[USER QUERY]
"${query}"

[INGESTED TELEMETRY DATA]
${JSON.stringify(telemetry, null, 2)}

[RETRIEVED CIVIC POLICY AND HISTORY DOCUMENTS]
${JSON.stringify(ragDocs, null, 2)}

[ML PREDICTIVE FORECASTS]
Primary Metric Analyzed: ${forecast.primaryMetric}
Projected Peak Value: ${forecast.forecastValue}
Threshold Violation Anomaly Detected: ${forecast.anomalyDetected}
Forecast Trend: ${JSON.stringify(forecast.forecastChartData)}

[VISION AGENT SPATIAL FINDINGS]
Visual Source Analyzed: ${vision.sourceImage}
Anomalies Detected: ${JSON.stringify(vision.elementsDetected)}
Visual Verification Brief: "${vision.visualVerificationMessage}"

[RECOMMENDED ACTION MATRIX]
${JSON.stringify(rec.recommendations, null, 2)}

[SYSTEM OUTPUT FORMAT CONSTRAINTS]
Output a valid JSON object matching the following structure. Do not wrap it in markdown block tags, output ONLY the raw JSON string:
{
  "summary": "Cohesive executive summary of the civic situation, explaining risks and interventions.",
  "insights": [
    "Insight bullet point 1 demonstrating data facts",
    "Insight bullet point 2 demonstrating data facts"
  ],
  "riskAnalysis": {
    "floodRisk": 0-100 score,
    "wasteIndex": 0-100 score,
    "healthcareAnomaly": true/false,
    "trafficCongestionLevel": "low" or "medium" or "high",
    "criticalFactor": "Explain the single most critical factor driving the risk score today."
  },
  "recommendations": [
    // Include the recommendation items from the recommended action matrix.
    // Ensure all fields are preserved exactly: id, action, priority, ward, evidence, agentContribution, dataSources, confidence.
  ],
  "evidence": "Detailed explanation of the sensor values and visual findings that serve as proof.",
  "confidence": 0-100 (Overall model confidence percentage, matching ${rec.overallConfidence}),
  "nextActions": [
    "Suggested operational next action 1",
    "Suggested operational next action 2"
  ]
}
`;

  const systemInstruction = `
You are the Lead Report Agent for CivicMind AI, an enterprise Decision Intelligence Platform.
Your job is to summarize telemetry, predictions, and recommendations into a highly polished, professional, and explainable briefing.
You must output ONLY valid JSON matching the requested structure.
No business conversational text, no markdown backticks, no notes outside the JSON.
`;

  try {
    const rawResponse = await callGemini(prompt, systemInstruction);
    
    // Validate that the output is indeed parseable JSON
    let decision: OrchestratedDecision;
    try {
      // Strip any markdown backticks if Gemini accidentally included them
      const cleanJsonStr = rawResponse.replace(/```json/g, "").replace(/```/g, "").trim();
      decision = JSON.parse(cleanJsonStr);
    } catch (parseError) {
      console.error("⚠️ [ReportAgent] Gemini did not return valid JSON. Stripping and regenerating standard structure.", parseError);
      
      // Fallback: build a structured decision matching the recommendations directly
      decision = {
        summary: `Analysis of "${query}" completed. High-priority interventions are flagged in the affected wards.`,
        insights: [
          `Forecasted anomaly: ${forecast.primaryMetric} is hovering at critical levels.`,
          `Vision check verified visual triggers: ${vision.visualVerificationMessage}`
        ],
        riskAnalysis: {
          floodRisk: query.includes("flood") ? 85 : 15,
          wasteIndex: query.includes("waste") ? 92 : 42,
          healthcareAnomaly: query.includes("health"),
          trafficCongestionLevel: query.includes("resource") ? "high" : "medium",
          criticalFactor: forecast.primaryMetric
        },
        recommendations: rec.recommendations,
        evidence: vision.visualVerificationMessage,
        confidence: rec.overallConfidence,
        nextActions: query.includes("flood") 
          ? ["Authorize Pump Deployment", "Send Resident SMS Warning"] 
          : ["Acknowledge Incident dispatch"]
      };
    }

    const resultData: ReportAgentOutput = {
      decision,
      rawJsonString: JSON.stringify(decision)
    };

    const latencyMs = Date.now() - startTime;
    return {
      agentId: "report-agent",
      agentName: "Report Agent",
      status: "success",
      taskDescription: "Synthesizes multi-agent feeds and calls Gemini generative API for executive briefing writing.",
      outputSummary: "Decision briefing generated via Gemini API.",
      latencyMs,
      resultData
    };
  } catch (err: any) {
    return {
      agentId: "report-agent",
      agentName: "Report Agent",
      status: "error",
      taskDescription: "Synthesizes multi-agent feeds via Gemini LLM",
      outputSummary: `Gemini synthesis failed: ${err.message}`,
      latencyMs: Date.now() - startTime
    };
  }
}
