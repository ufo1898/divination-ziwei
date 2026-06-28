// POST /api/divination — compute chart and save record
export const runtime = "nodejs";

import { NextRequest, NextResponse } from "next/server";
import { initDb, saveRecord } from "@/lib/db/index";
import { computeDivination } from "@/lib/engines/index";

export async function POST(request: NextRequest) {
  try {
    initDb();

    const body = await request.json();
    const { type, input } = body;

    if (!type || !input) {
      return NextResponse.json({ error: "缺少 type 或 input 参数" }, { status: 400 });
    }

    // Compute chart
    const chartData = computeDivination(type, input);

    // Save to DB (anonymous user for MVP)
    const userId = request.headers.get("x-user-id") || "anonymous";
    const record = saveRecord({
      user_id: userId,
      type,
      input,
      chart_data: chartData,
      question: input.question || "",
    });

    return NextResponse.json({
      id: record.id,
      type: record.type,
      chartData,
      createdAt: record.created_at,
    });
  } catch (err: any) {
    console.error("[divination] error:", err);
    return NextResponse.json(
      { error: err.message || "排盘计算失败" },
      { status: 500 },
    );
  }
}
