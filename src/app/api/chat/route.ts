import { NextRequest, NextResponse } from "next/server";
import { runDecisionIntelligencePipeline } from "@/agents/orchestrator";

export async function POST(req: NextRequest) {
  try {
    const { query } = await req.json();

    if (!query || typeof query !== "string") {
      return NextResponse.json(
        { error: "Query parameter is required and must be a string." },
        { status: 400 }
      );
    }

    console.log(`📡 [API/Chat] Received user query request: "${query}"`);
    const result = await runDecisionIntelligencePipeline(query);

    return NextResponse.json(result);
  } catch (error: any) {
    console.error("❌ [API/Chat] Pipeline execution encountered an unhandled error:", error);
    return NextResponse.json(
      { 
        error: "An internal error occurred during agentic pipeline execution.",
        message: error.message 
      },
      { status: 500 }
    );
  }
}
