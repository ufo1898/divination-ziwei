// GET /api/records?id=xxx — get a single record
// GET /api/records?userId=xxx — list records for a user
export const runtime = "nodejs";

import { NextRequest, NextResponse } from "next/server";
import { initDb, getRecord, getRecords } from "@/lib/db/index";

export async function GET(request: NextRequest) {
  try {
    initDb();

    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");
    const userId = searchParams.get("userId") || "anonymous";
    const limit = parseInt(searchParams.get("limit") || "20");
    const offset = parseInt(searchParams.get("offset") || "0");

    // Single record lookup
    if (id) {
      const record = getRecord(id);
      if (!record) {
        return NextResponse.json({ error: "记录未找到" }, { status: 404 });
      }
      return NextResponse.json({
        id: record.id,
        type: record.type,
        input: JSON.parse(record.input),
        chartData: JSON.parse(record.chart_data),
        question: record.question,
        aiReading: record.ai_reading,
        createdAt: record.created_at,
      });
    }

    // List records
    const records = getRecords(userId, limit, offset);
    return NextResponse.json(
      records.map((r) => ({
        id: r.id,
        type: r.type,
        chartData: JSON.parse(r.chart_data),
        question: r.question,
        aiReading: r.ai_reading,
        createdAt: r.created_at,
      })),
    );
  } catch (err: any) {
    console.error("[records] error:", err);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
