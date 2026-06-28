// 梅花易数 — stub
import type { ChartData, ChartElement } from "../types";
import { DivinationType } from "../types";

export interface MeihuaInput {
  numbers?: number[];
  things?: string;
  question: string;
}

export function computeMeihua(input: MeihuaInput): ChartData {
  const nums = input.numbers?.length ? input.numbers : [Date.now() % 100, (Date.now() % 50) + 1];
  const upper = (nums[0] % 8) || 8;
  const lower = (nums[1] % 8) || 8;
  const moving = (nums[2] || nums[0] + nums[1]) % 6 || 6;

  const elements: ChartElement[] = [
    { key: "upper", name: `上卦：${upper}`, position: "外卦", attributes: { "卦数": String(upper) } },
    { key: "lower", name: `下卦：${lower}`, position: "内卦", attributes: { "卦数": String(lower) } },
    { key: "moving", name: `动爻：第${moving}爻`, position: "变爻", attributes: { "位置": `第${moving}爻` } },
  ];

  return {
    type: DivinationType.Meihua,
    summary: `梅花易数 · 上${upper}下${lower} · 动第${moving}爻`,
    elements,
    meta: { upperTrigram: upper, lowerTrigram: lower, movingLine: moving, question: input.question },
  };
}
