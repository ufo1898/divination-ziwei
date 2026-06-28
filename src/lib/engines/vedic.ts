// 吠陀占星 — stub
import type { ChartData, ChartElement } from "../types";
import { DivinationType } from "../types";

export interface VedicInput {
  birthDate: string;
  latitude: number;
  longitude: number;
  timezone?: string;
}

export function computeVedic(input: VedicInput): ChartData {
  const elements: ChartElement[] = [
    { key: "birth", name: `出生：${input.birthDate} (${input.latitude}, ${input.longitude})`, position: "出生信息", attributes: {} },
    { key: "note", name: "完整吠陀星盘 Phase 2 上线", position: "提示", attributes: { "状态": "开发中", "Ayanamsa": "Lahiri ~24°" } },
  ];

  return {
    type: DivinationType.Vedic,
    summary: `吠陀占星 · ${input.birthDate}`,
    elements,
    meta: { birthDate: input.birthDate, latitude: input.latitude, longitude: input.longitude, note: "Phase 2 完整实现" },
  };
}
