// 紫微斗数 — stub
import type { ChartData, ChartElement } from "../types";
import { DivinationType } from "../types";

export interface ZiweiInput {
  birthDate: string;
  birthHour: number;
  gender: "male" | "female";
  timezone?: string;
}

export function computeZiwei(input: ZiweiInput): ChartData {
  const elements: ChartElement[] = [
    { key: "birth", name: `生辰：${input.birthDate} ${input.birthHour}:00`, position: "出生时间", attributes: {} },
    { key: "gender", name: input.gender === "male" ? "乾造" : "坤造", position: "性别", attributes: {} },
    { key: "note", name: "完整紫微排盘 Phase 2 上线", position: "提示", attributes: { "状态": "开发中" } },
  ];

  return {
    type: DivinationType.Ziwei,
    summary: `紫微斗数 · ${input.gender === "male" ? "乾造" : "坤造"} · ${input.birthDate}`,
    elements,
    meta: { birthDate: input.birthDate, birthHour: input.birthHour, gender: input.gender, note: "Phase 2 完整实现" },
  };
}
