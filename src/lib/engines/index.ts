// =============================================================================
// Engine Router — dispatches to the correct engine based on divination type
// =============================================================================

import type { ChartData } from "../types";
import { computeTarot } from "./tarot";
import { computeBazi } from "./bazi";
import { computeAstrology } from "./astrology";
import { computeLiuyao } from "./liuyao";
import { computeMeihua } from "./meihua";
import { computeQimen } from "./qimen";
import { computeZiwei } from "./ziwei";
import { computeVedic } from "./vedic";
import { computeRunes } from "./runes";
import { computeWenwang } from "./wenwang";

export function computeDivination(type: string, input: any): ChartData {
  switch (type) {
    case "tarot":      return computeTarot(input);
    case "bazi":       return computeBazi(input);
    case "astrology":  return computeAstrology(input);
    case "liuyao":     return computeLiuyao(input);
    case "meihua":     return computeMeihua(input);
    case "qimen":      return computeQimen(input);
    case "ziwei":      return computeZiwei(input);
    case "vedic":      return computeVedic(input);
    case "runes":      return computeRunes(input);
    case "wenwang":    return computeWenwang(input);
    default:
      throw new Error(`Unknown divination type: ${type}`);
  }
}
