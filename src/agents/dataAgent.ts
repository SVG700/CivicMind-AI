import { AgentStepResult } from "@/types";
import { queryBigQueryTelemetry } from "@/services/bigQueryService";
import { retrieveRAGContext } from "@/lib/rag/ragEngine";

export interface DataAgentOutput {
  query: string;
  telemetry: any[];
  ragDocs: any[];
}

/**
 * Data Agent - Ingests active telemetry sensors and retrieves RAG documents.
 */
export async function runDataAgent(query: string): Promise<AgentStepResult> {
  const startTime = Date.now();
  console.log("🤖 [DataAgent] Ingesting IoT sensor feeds and RAG documents...");

  try {
    const telemetry = await queryBigQueryTelemetry();
    const ragDocs = retrieveRAGContext(query, 2);

    const resultData: DataAgentOutput = {
      query,
      telemetry,
      ragDocs
    };

    const latencyMs = Date.now() - startTime;
    return {
      agentId: "data-agent",
      agentName: "Data Agent",
      status: "success",
      taskDescription: `Gathers telemetry streams and retrieves relevant context documents for query: "${query}"`,
      outputSummary: `Ingested telemetry for ${telemetry.length} wards. Retrieved ${ragDocs.length} policy guidelines.`,
      dataPointsUsed: telemetry.map(t => `${t.ward} stats`),
      latencyMs,
      resultData
    };
  } catch (error: any) {
    return {
      agentId: "data-agent",
      agentName: "Data Agent",
      status: "error",
      taskDescription: `Gathers telemetry streams and context for: "${query}"`,
      outputSummary: `Failed to retrieve data: ${error.message}`,
      latencyMs: Date.now() - startTime
    };
  }
}
