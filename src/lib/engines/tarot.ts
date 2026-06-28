// =============================================================================
// Tarot Engine — seeded shuffle + draw with spread logic
// =============================================================================

import { tarotDeck } from "../../data/tarot";
import type { ChartData, ChartElement } from "../types";
import { DivinationType } from "../types";

export interface TarotInput {
  spread: "single" | "three" | "celtic-cross";
  question?: string;
  seed?: string;
}

// Seeded PRNG (mulberry32)
function seededRandom(seed: string): () => number {
  let h = 0;
  for (let i = 0; i < seed.length; i++) {
    h = (Math.imul(31, h) + seed.charCodeAt(i)) | 0;
  }
  return function () {
    h |= 0;
    h = (h + 0x6d2b79f5) | 0;
    let t = Math.imul(h ^ (h >>> 15), 1 | h);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Fisher-Yates shuffle with seeded PRNG
function shuffle<T>(arr: T[], rng: () => number): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

const SPREAD_POSITIONS: Record<string, string[]> = {
  single: ["核心启示"],
  three: ["过去", "现在", "未来"],
  "celtic-cross": [
    "现状核心", "阻碍/助力", "潜意识的根基", "遥远的过去",
    "显意识的顶峰", "近期未来", "自我态度", "外部环境", "希望与恐惧", "最终结果",
  ],
};

export function computeTarot(input: TarotInput): ChartData {
  const seed = input.seed || Date.now().toString(36) + Math.random().toString(36);
  const rng = seededRandom(seed);
  const deck = shuffle(tarotDeck, rng);

  const count = input.spread === "celtic-cross" ? 10 : input.spread === "three" ? 3 : 1;
  const positions = SPREAD_POSITIONS[input.spread] || [];
  const drawn = deck.slice(0, count);

  // 50% chance upright, 50% reversed
  const elements: ChartElement[] = drawn.map((card, i) => {
    const isReversed = rng() > 0.5;
    const name = isReversed ? `${card.name}（逆位）` : card.name;
    const keywords = isReversed ? card.reversedKeywords : card.uprightKeywords;

    return {
      key: card.id,
      name,
      position: positions[i] || `位置${i + 1}`,
      attributes: {
        arcana: card.arcana === "major" ? "大阿尔卡纳" : "小阿尔卡纳",
        element: card.element,
        orientation: isReversed ? "逆位" : "正位",
        keywords: keywords.slice(0, 4).join("、"),
      },
    };
  });

  // Build summary from the first card
  const mainCard = elements[0];
  const summary = input.spread === "single"
    ? `核心启示：${mainCard.name}`
    : `${count}张牌阵 · 核心：${mainCard.name}`;

  return {
    type: DivinationType.Tarot,
    summary,
    elements,
    meta: { spread: input.spread, seed },
  };
}
