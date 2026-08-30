import { NextResponse } from "next/server";
import { getActiveSources } from "@/lib/supabase/db";

export async function GET() {
  try {
    const sources = await getActiveSources();
    return NextResponse.json({
      success: true,
      sources,
      count: sources.length,
    });
  } catch (error: unknown) {
    console.error("GET /api/sources error:", error);
    const message = error instanceof Error ? error.message : "Failed to fetch active sources";
    return NextResponse.json(
      {
        success: false,
        error: message,
      },
      { status: 500 }
    );
  }
}
