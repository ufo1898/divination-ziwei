// 奇门遁甲 — stub
import type { ChartData, ChartElement } from "../types";
import { DivinationType } from "../types";

export interface QimenInput {
  datetime: string;
  question: string;
}

export function computeQimen(input: QimenInput): ChartData {
  const d = new Date(input.datetime);
  const elements: ChartElement[] = [
    { key: "time", name: `时间：${d.toLocaleString("zh-CN")}`, position: "排盘时刻", attributes: {} },
    { key: "stem", name: "时干：待计算", position: "时柱", attributes: { "状态": "Phase 2 完善" } },
    { key: "branch", name: "时支：待计算", position: "时柱", attributes: { "状态": "Phase 2 完善" } },
  ];

  return {
    type: DivinationType.Qimen,
    summary: `奇门遁甲 · ${d.toLocaleDateString("zh-CN")} · 问：${input.question?.slice(0, 15) || "未设"}`,
    elements,
    meta: { datetime: input.datetime, question: input.question, note: "完整奇门排盘 Phase 2 上线" },
  };
}
