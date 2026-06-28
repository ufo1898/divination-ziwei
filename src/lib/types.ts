// =============================================================================
// divination-platform — shared TypeScript types
// =============================================================================

// -----------------------------------------------------------------------------
// DivinationType enum — all supported divination systems
// -----------------------------------------------------------------------------

/** Enum of all 10 supported divination types. */
export enum DivinationType {
  Tarot = "tarot",
  Bazi = "bazi",
  Astrology = "astrology",
  Liuyao = "liuyao",
  Meihua = "meihua",
  Qimen = "qimen",
  Ziwei = "ziwei",
  Vedic = "vedic",
  Runes = "runes",
  Wenwang = "wenwang",
}

// -----------------------------------------------------------------------------
// Divination meta — human-readable metadata for each divination type
// -----------------------------------------------------------------------------

/** Category grouping for divination systems. */
export type DivinationCategory = "chinese" | "western" | "indian" | "nordic";

/** Static metadata for a single divination type. */
export interface DivinationMeta {
  name: string;
  icon: string;
  description: string;
  category: DivinationCategory;
}

/** Lookup map: every DivinationType keyed to its metadata. */
export const DIVINATION_META: Record<DivinationType, DivinationMeta> = {
  [DivinationType.Tarot]: {
    name: "塔罗牌",
    icon: "🃏",
    description: "78 张牌阵解读过去、现在与未来的能量流向",
    category: "western",
  },
  [DivinationType.Bazi]: {
    name: "八字",
    icon: "☯️",
    description: "根据出生年月日时推算四柱八字，解读命理格局",
    category: "chinese",
  },
  [DivinationType.Astrology]: {
    name: "占星",
    icon: "✨",
    description: "基于出生时间与地点的星盘分析，解读行星能量",
    category: "western",
  },
  [DivinationType.Liuyao]: {
    name: "六爻",
    icon: "🪙",
    description: "掷六次铜钱起卦，断事问吉凶",
    category: "chinese",
  },
  [DivinationType.Meihua]: {
    name: "梅花易数",
    icon: "🌸",
    description: "以数起卦，灵活应变，万物皆可占",
    category: "chinese",
  },
  [DivinationType.Qimen]: {
    name: "奇门遁甲",
    icon: "🏯",
    description: "结合时辰与方位，推演时空格局",
    category: "chinese",
  },
  [DivinationType.Ziwei]: {
    name: "紫微斗数",
    icon: "⭐",
    description: "排十二宫命盘，看星曜布局与人生轨迹",
    category: "chinese",
  },
  [DivinationType.Vedic]: {
    name: "吠陀占星",
    icon: "🕉️",
    description: "印度吠陀星盘，分析二十七宿与行星周期",
    category: "indian",
  },
  [DivinationType.Runes]: {
    name: "如尼符文",
    icon: "ᚠ",
    description: "北欧符文阵，汲取古老符号的智慧",
    category: "nordic",
  },
  [DivinationType.Wenwang]: {
    name: "文王卦",
    icon: "📜",
    description: "六枚铜钱起卦，参照周易六十四卦断吉凶",
    category: "chinese",
  },
};

// -----------------------------------------------------------------------------
// ChartData — standardized divination result returned by every engine
// -----------------------------------------------------------------------------

/** A single element within a divination chart (card, line, house, planet, etc.). */
export interface ChartElement {
  /** Machine-readable key (e.g. "the-fool", "sibling-palace"). */
  key: string;
  /** Human-readable name (e.g. "The Fool", "兄弟宫"). */
  name: string;
  /** Position within the spread or chart (e.g. "past", "1st-house"). Optional. */
  position?: string;
  /** Additional type-specific attributes (e.g. orientation, zodiac sign). */
  attributes?: Record<string, string>;
}

/** Standardized divination result produced by every engine. */
export interface ChartData {
  /** Which divination system produced this result. */
  type: DivinationType;
  /** One-line summary suitable for display in a card or list. */
  summary: string;
  /** Ordered list of chart elements (cards, lines, houses, runes, etc.). */
  elements: ChartElement[];
  /** Type-specific supplementary data (house details, luck pillars, rune names, etc.). */
  meta: Record<string, unknown>;
}

// -----------------------------------------------------------------------------
// Divination input types — one per divination system
// -----------------------------------------------------------------------------

/** Shared discriminator field present on every input type. */
interface DivinationInputBase<T extends DivinationType> {
  type: T;
}

/** Tarot — card-based divination with configurable spread. */
export interface TarotInput extends DivinationInputBase<DivinationType.Tarot> {
  spread: "single" | "three" | "celtic-cross";
  question?: string;
  seed?: string;
}

/** Bazi (八字) — Four Pillars of Destiny based on birth date and hour. */
export interface BaziInput extends DivinationInputBase<DivinationType.Bazi> {
  /** ISO-8601 date string (YYYY-MM-DD). */
  birthDate: string;
  /** Hour of birth in 24-hour format (0–23). */
  birthHour: number;
  /** IANA timezone identifier (e.g. "Asia/Shanghai"). Defaults to UTC+8 if omitted. */
  timezone?: string;
  gender?: "male" | "female";
}

/** Western Astrology — natal chart based on birth date, time, and location. */
export interface AstrologyInput
  extends DivinationInputBase<DivinationType.Astrology> {
  /** ISO-8601 date-time string. */
  birthDate: string;
  /** Decimal degrees, positive north. */
  latitude: number;
  /** Decimal degrees, positive east. */
  longitude: number;
  /** IANA timezone identifier. Defaults to UTC if omitted. */
  timezone?: string;
}

/** Liuyao (六爻) — six-coin-toss divination. */
export interface LiuyaoInput
  extends DivinationInputBase<DivinationType.Liuyao> {
  /**
   * Six toss results, each value is the sum of 3 coins:
   * 6 = old yin (⚋→⚊), 7 = young yang (⚊), 8 = young yin (⚋), 9 = old yang (⚊→⚋).
   */
  coins: number[];
  question: string;
}

/** Meihua Yishu (梅花易数) — number-based divination. */
export interface MeihuaInput
  extends DivinationInputBase<DivinationType.Meihua> {
  /** Optional seed numbers used to derive the hexagrams. */
  numbers?: number[];
  /** An object, event, or observation that triggered the divination. */
  things?: string;
  question: string;
}

/** Qimen Dunjia (奇门遁甲) — time-and-space divination. */
export interface QimenInput extends DivinationInputBase<DivinationType.Qimen> {
  /** ISO-8601 date-time string for the divination moment. */
  datetime: string;
  question: string;
}

/** Ziwei Doushu (紫微斗数) — Purple Star Astrology. */
export interface ZiweiInput
  extends DivinationInputBase<DivinationType.Ziwei> {
  /** ISO-8601 date string (YYYY-MM-DD). */
  birthDate: string;
  /** Hour of birth in 24-hour format (0–23). */
  birthHour: number;
  gender: "male" | "female";
  /** IANA timezone identifier. Defaults to UTC+8 if omitted. */
  timezone?: string;
}

/** Vedic Astrology (Jyotisha) — sidereal natal chart. */
export interface VedicInput extends DivinationInputBase<DivinationType.Vedic> {
  /** ISO-8601 date-time string. */
  birthDate: string;
  /** Decimal degrees, positive north. */
  latitude: number;
  /** Decimal degrees, positive east. */
  longitude: number;
  /** IANA timezone identifier. Defaults to UTC if omitted. */
  timezone?: string;
}

/** Runes — Nordic rune divination with configurable spread. */
export interface RunesInput extends DivinationInputBase<DivinationType.Runes> {
  spread: "single" | "three" | "five";
  question?: string;
  seed?: string;
}

/** Wenwang Gua (文王卦) — King Wen's hexagram divination. */
export interface WenwangInput
  extends DivinationInputBase<DivinationType.Wenwang> {
  /** Six coin toss results (each value 2 or 3, indicating yin/yang line). */
  coins: number[];
  question: string;
}

// -----------------------------------------------------------------------------
// DivinationInput — discriminated union of all input types
// -----------------------------------------------------------------------------

/**
 * Discriminated union of every divination input. Use the `type` field
 * (DivinationType enum) to narrow to the correct input shape.
 *
 * @example
 * function handle(input: DivinationInput) {
 *   switch (input.type) {
 *     case DivinationType.Tarot:
 *       // input is TarotInput — spread, question?, seed?
 *       break;
 *     case DivinationType.Bazi:
 *       // input is BaziInput — birthDate, birthHour, timezone?, gender?
 *       break;
 *     // …handle remaining cases…
 *   }
 * }
 */
export type DivinationInput =
  | TarotInput
  | BaziInput
  | AstrologyInput
  | LiuyaoInput
  | MeihuaInput
  | QimenInput
  | ZiweiInput
  | VedicInput
  | RunesInput
  | WenwangInput;

// -----------------------------------------------------------------------------
// Record — a persisted divination session
// -----------------------------------------------------------------------------

/** Persisted divination record stored in the database. */
export interface DivinationRecord {
  /** UUID v4 primary key. */
  id: string;
  /** Foreign key to the User who performed this divination. */
  userId: string;
  /** Divination system used. */
  type: DivinationType;
  /** The raw input provided by the user (discriminated union). */
  input: DivinationInput;
  /** The standardized chart result produced by the engine. */
  chartData: ChartData;
  /** The user's original question (may also be embedded in input). */
  question?: string;
  /** LLM-generated natural-language reading. */
  aiReading?: string;
  /** ISO-8601 timestamp of creation. */
  createdAt: string;
}

// -----------------------------------------------------------------------------
// User — account profile
// -----------------------------------------------------------------------------

/** User account. */
export interface User {
  /** UUID v4 primary key. */
  id: string;
  /** Display name. Optional for anonymous-first UX. */
  nickname?: string;
  /** Remaining credit balance (1 credit = 1 divination). */
  credits: number;
  /** Subscription plan tier. */
  plan: "free" | "pro" | "enterprise";
}
