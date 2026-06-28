// 卢恩符文 — stub
import type { ChartData, ChartElement } from "../types";
import { DivinationType } from "../types";
import { ELDER_FUTHARK_RUNES } from "../../data/runes";

export interface RunesInput {
  spread: "single" | "three" | "five";
  question?: string;
  seed?: string;
}

function seededRandom(seed: string): () => number {
  let h = 0;
  for (let i = 0; i < seed.length; i++) h = (Math.imul(31, h) + seed.charCodeAt(i)) | 0;
  return () => { h |= 0; h = (h + 0x6d2b79f5) | 0; let t = Math.imul(h ^ (h >>> 15), 1 | h); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}

const POSITIONS: Record<string, string[]> = {
  single: ["核心启示"],
  three: ["过去", "现在", "未来"],
  five: ["概述", "挑战", "行动", "牺牲", "结果"],
};

export function computeRunes(input: RunesInput): ChartData {
  const seed = input.seed || Date.now().toString(36);
  const rng = seededRandom(seed);
  const shuffled = [...ELDER_FUTHARK_RUNES].sort(() => rng() - 0.5);
  const count = input.spread === "five" ? 5 : input.spread === "three" ? 3 : 1;
  const drawn = shuffled.slice(0, count);
  const positions = POSITIONS[input.spread] || [];

  const elements: ChartElement[] = drawn.map((rune, i) => ({
    key: rune.id,
    name: rune.name,
    position: positions[i] || `位置${i + 1}`,
    attributes: { letter: rune.letter, keywords: rune.keywords.slice(0, 3).join("、") },
  }));

  return {
    type: DivinationType.Runes,
    summary: input.spread === "single" ? `符文启示：${drawn[0].name}` : `${count}符文阵 · 核心：${drawn[0].name}`,
    elements,
    meta: { spread: input.spread, seed },
  };
}
