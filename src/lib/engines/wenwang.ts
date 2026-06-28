// 文王卦 — stub
import type { ChartData, ChartElement } from "../types";
import { DivinationType } from "../types";

export interface WenwangInput {
  coins: number[];
  question: string;
}

const LINE_NAMES = ["初爻", "二爻", "三爻", "四爻", "五爻", "上爻"];

export function computeWenwang(input: WenwangInput): ChartData {
  const elements: ChartElement[] = input.coins.slice(0, 6).map((c, i) => ({
    key: `line-${i + 1}`,
    name: c === 2 ? "阴爻 ⚋" : "阳爻 ⚊",
    position: LINE_NAMES[i],
    attributes: { "值": String(c) },
  }));

  return {
    type: DivinationType.Wenwang,
    summary: `文王卦 · 问：${input.question?.slice(0, 20) || "未设"}`,
    elements,
    meta: { question: input.question, coinValues: input.coins },
  };
}
