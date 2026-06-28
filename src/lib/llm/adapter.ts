// =============================================================================
// divination-platform — DeepSeek LLM streaming adapter
// =============================================================================
//
// Edge-compatible: uses global fetch() with no Node.js specific imports.
// Returns an AsyncGenerator<string> that yields text chunks as they arrive.
//
// Usage:
//   const stream = streamInterpret(chartData, question, userProfile);
//   for await (const chunk of stream) { console.write(chunk); }
// =============================================================================

import type { ChartData } from "../types";

// -----------------------------------------------------------------------------
// Configuration
// -----------------------------------------------------------------------------

const DEEPSEEK_BASE = "https://api.deepseek.com/v1/chat/completions";
const MODEL = "deepseek-chat";
const TIMEOUT_MS = 30_000; // 30-second timeout for the initial connection + first token
const MAX_RETRIES = 2;

/** Shape DeepSeek streams back per-chunk (simplified — only fields we consume). */
interface DeepSeekDelta {
  content?: string;
}

interface DeepSeekChoice {
  index: number;
  delta: DeepSeekDelta;
  finish_reason: string | null;
}

interface DeepSeekChunk {
  choices: DeepSeekChoice[];
}

// -----------------------------------------------------------------------------
// Helpers
// -----------------------------------------------------------------------------

/** Abort a fetch() after `ms` milliseconds. */
function withTimeout(ms: number): { signal: AbortSignal; clear: () => void } {
  const controller = new AbortController();
  const tid = setTimeout(() => controller.abort(), ms);
  return {
    signal: controller.signal,
    clear: () => clearTimeout(tid),
  };
}

/** Return a user-facing fallback when the API is unreachable. */
function fallbackMessage(): string {
  return (
    "很抱歉，当前 AI 解读服务暂时无法连接。\n\n" +
    "请您稍后再试，或先查看排盘结果中的图表信息。\n" +
    "我们的技术团队会尽快恢复服务。🙏"
  );
}

/**
 * Parse a single SSE "data:" line into deltas.
 * Returns an empty array for lines that are not content-bearing (e.g. "[DONE]",
 * comments starting with ":", or blank lines).
 */
function parseSSELine(line: string): string[] {
  const trimmed = line.trim();
  if (!trimmed || trimmed.startsWith(":")) return [];
  if (!trimmed.startsWith("data:")) return [];

  const json = trimmed.slice(5).trim();
  if (!json || json === "[DONE]") return [];

  try {
    const chunk: DeepSeekChunk = JSON.parse(json);
    const out: string[] = [];
    for (const choice of chunk.choices) {
      if (choice.delta?.content) {
        out.push(choice.delta.content);
      }
    }
    return out;
  } catch {
    // Malformed JSON — skip this line silently (network glitch).
    return [];
  }
}

// -----------------------------------------------------------------------------
// Core streaming function
// -----------------------------------------------------------------------------

/**
 * Stream an AI divination interpretation from the DeepSeek API.
 *
 * Uses Server-Sent Events over a POST body with `stream: true`.  Yields one
 * text chunk per delta received from the API.  On timeout or transport error
 * emits a polite fallback message instead of throwing.
 *
 * @param chartData   The standardized chart produced by the divination engine.
 * @param question    The user's original question (may be empty for general readings).
 * @param userProfile Optional demographic hints (gender, ageRange) for personalisation.
 * @returns An async generator that yields text deltas.
 */
export async function* streamInterpret(
  chartData: ChartData,
  question: string,
  userProfile?: { gender?: string; ageRange?: string },
): AsyncGenerator<string> {
  const apiKey = process.env.DEEPSEEK_API_KEY;
  if (!apiKey) {
    yield "配置错误：未设置 DEEPSEEK_API_KEY 环境变量。请联系管理员。";
    return;
  }

  // Build prompts (lazy import to avoid top-level coupling — fine in practice).
  const { buildSystemPrompt, buildUserPrompt } = await import("./prompts");
  const systemPrompt = buildSystemPrompt(chartData.type);
  const userPrompt = buildUserPrompt(chartData.type, chartData, question, userProfile);

  const body = {
    model: MODEL,
    messages: [
      { role: "system", content: systemPrompt },
      { role: "user", content: userPrompt },
    ],
    stream: true,
    temperature: 0.7,
    max_tokens: 2048,
  };

  // Retry loop — only retry on network-level failures (not HTTP 4xx).
  let lastError: unknown = null;

  for (let attempt = 0; attempt <= MAX_RETRIES; attempt++) {
    if (attempt > 0) {
      // Exponential backoff: 500 ms, then 1500 ms
      await sleep(500 * Math.pow(3, attempt - 1));
    }

    try {
      const { signal, clear } = withTimeout(TIMEOUT_MS);

      const response = await fetch(DEEPSEEK_BASE, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify(body),
        signal,
      });

      clear(); // connection established — cancel connection timeout

      if (!response.ok) {
        // 4xx / 5xx — read the body for a debug hint but do NOT retry 4xx.
        let detail = "";
        try {
          const errBody = await response.text();
          detail = errBody.slice(0, 300);
        } catch { /* ignore */ }

        if (response.status >= 400 && response.status < 500) {
          // Client error — don't retry.
          yield `API 请求错误 (${response.status}): ${detail || "请检查 API Key 和请求参数。"}`;
          return;
        }
        // 5xx — may retry.
        throw new Error(`DeepSeek HTTP ${response.status}: ${detail}`);
      }

      // -----------------------------------------------------------------------
      // Process the SSE stream
      // -----------------------------------------------------------------------
      if (!response.body) {
        throw new Error("Response body is null — streaming not supported.");
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder("utf-8");
      let buffer = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });

        // SSE lines are separated by \n\n (or \n\r\n).
        // Split on double-newline to get complete events.
        while (true) {
          const idx = buffer.indexOf("\n\n");
          if (idx === -1) break;

          const event = buffer.slice(0, idx);
          buffer = buffer.slice(idx + 2);

          for (const line of event.split("\n")) {
            const tokens = parseSSELine(line);
            for (const token of tokens) {
              yield token;
            }
          }
        }
      }

      // Flush any remaining data in the buffer.
      if (buffer.trim()) {
        for (const line of buffer.split("\n")) {
          const tokens = parseSSELine(line);
          for (const token of tokens) {
            yield token;
          }
        }
      }

      // Success — exit retry loop.
      return;
    } catch (err: unknown) {
      lastError = err;

      // AbortError — timeout, retry if we have attempts left.
      if (err instanceof DOMException && err.name === "AbortError") {
        if (attempt < MAX_RETRIES) continue;
        yield fallbackMessage();
        return;
      }

      // TypeError — typically a network error (DNS, connection refused).
      if (err instanceof TypeError) {
        if (attempt < MAX_RETRIES) continue;
        yield fallbackMessage();
        return;
      }

      // Other errors — retry the generic Error thrown above for 5xx.
      if (attempt < MAX_RETRIES) continue;

      // Exhausted retries.
      console.error("[adapter] streamInterpret failed:", lastError);
      yield fallbackMessage();
      return;
    }
  }
}

// -----------------------------------------------------------------------------
// Utilities
// -----------------------------------------------------------------------------

/** Promise-based sleep for use inside async generators. */
function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
