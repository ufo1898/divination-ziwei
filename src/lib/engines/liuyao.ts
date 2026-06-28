// 六爻金钱卦 — stub (full implementation in Phase 2)
import type { ChartData, ChartElement } from "../types";
import { DivinationType } from "../types";

export interface LiuyaoInput {
  coins: number[];   // 6 toss results (6,7,8,9)
  question: string;
}

const LINE_NAMES = ["初爻", "二爻", "三爻", "四爻", "五爻", "上爻"];
const YAO_NAMES: Record<number, string> = { 6: "老阴 ⚋×", 7: "少阳 ⚊", 8: "少阴 ⚋", 9: "老阳 ⚊○" };

export function computeLiuyao(input: LiuyaoInput): ChartData {
  const elements: ChartElement[] = input.coins.slice(0, 6).map((c, i) => ({
    key: `yao-${i + 1}`,
    name: YAO_NAMES[c] || `爻${c}`,
    position: LINE_NAMES[i],
    attributes: { "爻值": String(c), "变动": c === 6 || c === 9 ? "动爻" : "静爻" },
  }));

  const movingLines = input.coins.filter((c) => c === 6 || c === 9).length;

  return {
    type: DivinationType.Liuyao,
    summary: `六爻卦 · ${movingLines}个动爻 · 问：${input.question?.slice(0, 20) || "未设"}`,
    elements,
    meta: { question: input.question, movingLineCount: movingLines },
  };
}
