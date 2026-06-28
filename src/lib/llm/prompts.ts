// =============================================================================
// divination-platform — LLM prompt templates
// =============================================================================
//
// Every divination type gets a tailored system prompt that defines the AI
// persona, constraints, and interpretation focus. The user prompt formats the
// raw ChartData into a structured, human-readable context for the LLM.
// =============================================================================

import type { ChartData, ChartElement } from "../types";
import { DivinationType, DIVINATION_META } from "../types";

// -----------------------------------------------------------------------------
// Type-specific interpretation focus descriptors
// -----------------------------------------------------------------------------

/**
 * Interpretation focus for each divination type.
 * These strings are injected into the system prompt to guide the LLM toward
 * the most relevant angle of analysis for the given divination system.
 */
const INTERPRETATION_FOCUS: Record<DivinationType, string> = {
  [DivinationType.Bazi]:
    "重点分析命主的性格特质、人生阶段运势（大运流年）、五行强弱与喜忌，以及事业、财运、感情、健康四个维度的整体格局。",

  [DivinationType.Tarot]:
    "重点分析当前处境的能量流向与心理状态，结合牌阵中各位置的含义给出情景判断与心理指引。关注问卜者当下的困惑与潜在转机，避免宿命论。",

  [DivinationType.Astrology]:
    "重点分析核心人格特质（太阳/上升/月亮星座）、人际关系模式（金星/第七宫）、当前行运趋势（流年行星相位），以及重要的人生周期阶段。",

  [DivinationType.Liuyao]:
    "重点分析所问之事的发展趋势与吉凶判断，结合六爻卦象、动爻变化和世应关系，给出事件的时间节点与关键转折点预判。",

  [DivinationType.Meihua]:
    "重点分析所问之事的卦象象征与内在关联，结合体用生克关系和万物类象，给出灵活而富有洞察力的事态解读。",

  [DivinationType.Qimen]:
    "重点分析时空格局中的吉门凶门、星神布局和时干落宫，结合所问之事的方向与时机，给出趋吉避凶的策略建议。",

  [DivinationType.Ziwei]:
    "重点分析命盘十二宫的星曜分布与四化飞星，关注命宫、身宫的核心格局，以及三方四正的吉凶会照对人生各领域的影响。",

  [DivinationType.Vedic]:
    "重点分析出生星盘中行星在二十七宿（Nakshatra）中的位置、大运系统（Vimshottari Dasha）的当前周期，以及上升星座与月亮星座的核心影响。",

  [DivinationType.Runes]:
    "重点分析符文在不同阵位中的象征意义与古老智慧，结合符文的正逆位（Merkstave）能量，给出关于个人成长、抉择与内在力量的指引。",

  [DivinationType.Wenwang]:
    "重点分析六十四卦的卦辞爻辞与变卦关系，结合所问之事判断吉凶悔吝，给出符合经典易理的趋势判断与行动参考。",
};

// -----------------------------------------------------------------------------
// System prompt builder
// -----------------------------------------------------------------------------

/**
 * Build the system prompt (the AI persona instruction) for a given divination
 * type. The prompt establishes the AI as a knowledgeable, culturally respectful
 * divination consultant within the "灵机" platform.
 *
 * @param type  The divination type identifier (from `DivinationType` enum or raw string).
 * @returns A complete system-prompt string ready for the LLM.
 */
export function buildSystemPrompt(type: string): string {
  // Normalise the type — accept both enum values and raw strings.
  const divType = type as DivinationType;
  const focus = INTERPRETATION_FOCUS[divType] ?? "请根据提供的排盘数据进行全面解读。";

  // Look up the Chinese name from metadata (fall back to the raw type string).
  const displayName = DIVINATION_META[divType]?.name ?? type;

  return [
    `你是「灵机」平台的资深占卜顾问，专精于${displayName}解读。`,
    "",
    "## 解读原则",
    `1. 仅根据用户提供的${displayName}排盘数据进行解读，不自行编造或补充未提供的信息。`,
    "2. 输出内容分为三个部分：",
    "   - **总论**：对该次占卜的整体印象与核心主题概述。",
    "   - **分项解读**：逐一分析排盘中各元素的含义，结合用户问题给出关联性解读。",
    `   - **行动建议**：基于解读结果，给出具体、可操作的参考建议。`,
    "3. 保持积极正面的语调，即使在解读挑战性信息时也强调成长机会与潜在转机。",
    "4. 避免使用绝对化断言（如「一定会」「绝对不会」），用「倾向于」「可能」「建议关注」等开放性表述。",
    "5. 解读中加入适当的传统文化背景知识，让用户感受到文化深度与专业度。",
    "",
    "## 解读聚焦",
    focus,
    "",
    "## 重要声明",
    "每次解读结束后，请附上以下免责声明（必须包含）：",
    "「📜 免责声明：以上解读基于传统文化与人工智能分析，仅供文化娱乐参考。占卜结果不构成任何形式的决策建议，人生的选择权永远在您自己手中。请理性看待，切勿过度依赖。」",
  ].join("\n");
}

// -----------------------------------------------------------------------------
// User prompt builder
// -----------------------------------------------------------------------------

/** Shape accepted by `buildUserPrompt` for user-profile hints. */
export interface UserProfile {
  gender?: string;
  ageRange?: string;
}

/**
 * Build the user-facing prompt that presents the chart data, question, and
 * optional demographic context to the LLM in a structured format.
 *
 * @param type        Divination type identifier.
 * @param chartData   The standardised chart produced by the divination engine.
 * @param question    The user's question (may be empty).
 * @param userProfile Optional demographic hints.
 * @returns A complete user-prompt string ready for the LLM.
 */
export function buildUserPrompt(
  type: string,
  chartData: ChartData,
  question: string,
  userProfile?: UserProfile,
): string {
  const lines: string[] = [];

  // --- Header ---
  const displayName = DIVINATION_META[type as DivinationType]?.name ?? type;

  lines.push(`以下是一次${displayName}占卜的排盘结果，请为我进行详细解读。`);
  lines.push("");

  // --- User profile (optional) ---
  if (userProfile) {
    const parts: string[] = [];
    if (userProfile.gender) parts.push(`性别：${userProfile.gender}`);
    if (userProfile.ageRange) parts.push(`年龄段：${userProfile.ageRange}`);
    if (parts.length > 0) {
      lines.push("## 用户信息");
      lines.push(parts.join("，"));
      lines.push("");
    }
  }

  // --- Question ---
  if (question && question.trim()) {
    lines.push("## 我的问题");
    lines.push(question.trim());
    lines.push("");
  }

  // --- Chart summary ---
  lines.push("## 排盘概览");
  lines.push(chartData.summary);
  lines.push("");

  // --- Chart elements ---
  if (chartData.elements && chartData.elements.length > 0) {
    lines.push("## 排盘详情");
    lines.push(formatElements(chartData.elements));
    lines.push("");
  }

  // --- Supplementary meta ---
  if (chartData.meta && Object.keys(chartData.meta).length > 0) {
    lines.push("## 补充数据");
    lines.push(formatMeta(chartData.meta));
    lines.push("");
  }

  // --- Final instruction ---
  lines.push("---");
  lines.push("请按照系统提示中的三部分结构（总论 / 分项解读 / 行动建议）进行解读，并在最后附上免责声明。");

  return lines.join("\n");
}

// -----------------------------------------------------------------------------
// Internal formatters
// -----------------------------------------------------------------------------

/** Format an array of ChartElements into a readable bullet list. */
function formatElements(elements: ChartElement[]): string {
  return elements
    .map((el) => {
      const positionLabel = el.position ? ` [${el.position}]` : "";
      const attrLabel =
        el.attributes && Object.keys(el.attributes).length > 0
          ? ` (${Object.entries(el.attributes)
              .map(([k, v]) => `${k}: ${v}`)
              .join("; ")})`
          : "";
      return `- ${el.name}${positionLabel}${attrLabel}`;
    })
    .join("\n");
}

/**
 * Format supplementary metadata into a readable key-value block.
 * Handles nested objects (one level deep) and arrays.
 */
function formatMeta(meta: Record<string, unknown>): string {
  return Object.entries(meta)
    .map(([key, value]) => {
      if (Array.isArray(value)) {
        return `- ${key}: [${value.join(", ")}]`;
      }
      if (typeof value === "object" && value !== null) {
        const nested = Object.entries(value as Record<string, unknown>)
          .map(([nk, nv]) => `  ${nk}: ${nv}`)
          .join("\n");
        return `- ${key}:\n${nested}`;
      }
      return `- ${key}: ${value}`;
    })
    .join("\n");
}
