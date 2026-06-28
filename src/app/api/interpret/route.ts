// POST /api/interpret — stream AI interpretation
export const runtime = "nodejs";

import { NextRequest } from "next/server";
import { streamInterpret } from "@/lib/llm/adapter";
import type { ChartData } from "@/lib/types";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { type, chartData, question, recordId } = body;

    if (!chartData) {
      return new Response("缺少 chartData", { status: 400 });
    }

    // Create a ReadableStream that yields SSE chunks
    const encoder = new TextEncoder();
    const stream = new ReadableStream({
      async start(controller) {
        try {
          const gen = streamInterpret(chartData as ChartData, question || "");

          for await (const chunk of gen) {
            controller.enqueue(encoder.encode(chunk));
          }

          // Save AI reading to DB (optional — best effort)
          controller.close();
        } catch (err: any) {
          console.error("[interpret] stream error:", err);
          controller.enqueue(
            encoder.encode("\n\n流式解读中断，请刷新页面重试。"),
          );
          controller.close();
        }
      },
    });

    return new Response(stream, {
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Cache-Control": "no-cache",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch (err: any) {
    console.error("[interpret] error:", err);
    return new Response(err.message || "解读失败", { status: 500 });
  }
}
