// =============================================================================
// divination-platform — static reference data: Zodiac, Planets, Houses,
// Aspects, and Tarot (78 cards)
// =============================================================================

// -----------------------------------------------------------------------------
// Western Astrology — 12 Zodiac Signs
// -----------------------------------------------------------------------------

export type Element = "Fire" | "Earth" | "Air" | "Water";
export type Modality = "Cardinal" | "Fixed" | "Mutable";
export type PlanetRuler =
  | "Sun"
  | "Moon"
  | "Mercury"
  | "Venus"
  | "Mars"
  | "Jupiter"
  | "Saturn"
  | "Uranus"
  | "Neptune"
  | "Pluto";

export interface ZodiacSign {
  /** English name. */
  name: string;
  /** Unicode symbol. */
  symbol: string;
  /** Chinese name. */
  nameZh: string;
  /** Approximate tropical date range (day-month). */
  dateRange: [string, string];
  /** Classical element. */
  element: Element;
  /** Cardinal / Fixed / Mutable. */
  modality: Modality;
  /** Modern ruling planet(s). */
  rulingPlanet: PlanetRuler | [PlanetRuler, PlanetRuler];
  /** Polarity: true = masculine (yang), false = feminine (yin). */
  yang: boolean;
  /** 5–6 interpretive keywords. */
  keywords: string[];
}

export const ZODIAC_SIGNS: readonly ZodiacSign[] = [
  {
    name: "Aries",
    symbol: "♈",
    nameZh: "白羊座",
    dateRange: ["21 Mar", "19 Apr"],
    element: "Fire",
    modality: "Cardinal",
    rulingPlanet: "Mars",
    yang: true,
    keywords: ["courage", "initiative", "passion", "impulsiveness", "leadership"],
  },
  {
    name: "Taurus",
    symbol: "♉",
    nameZh: "金牛座",
    dateRange: ["20 Apr", "20 May"],
    element: "Earth",
    modality: "Fixed",
    rulingPlanet: "Venus",
    yang: false,
    keywords: ["stability", "sensuality", "perseverance", "materialism", "loyalty"],
  },
  {
    name: "Gemini",
    symbol: "♊",
    nameZh: "双子座",
    dateRange: ["21 May", "20 Jun"],
    element: "Air",
    modality: "Mutable",
    rulingPlanet: "Mercury",
    yang: true,
    keywords: ["curiosity", "adaptability", "wit", "duality", "communication"],
  },
  {
    name: "Cancer",
    symbol: "♋",
    nameZh: "巨蟹座",
    dateRange: ["21 Jun", "22 Jul"],
    element: "Water",
    modality: "Cardinal",
    rulingPlanet: "Moon",
    yang: false,
    keywords: ["nurturing", "sensitivity", "protection", "intuition", "emotional-depth"],
  },
  {
    name: "Leo",
    symbol: "♌",
    nameZh: "狮子座",
    dateRange: ["23 Jul", "22 Aug"],
    element: "Fire",
    modality: "Fixed",
    rulingPlanet: "Sun",
    yang: true,
    keywords: ["creativity", "confidence", "generosity", "drama", "self-expression"],
  },
  {
    name: "Virgo",
    symbol: "♍",
    nameZh: "处女座",
    dateRange: ["23 Aug", "22 Sep"],
    element: "Earth",
    modality: "Mutable",
    rulingPlanet: "Mercury",
    yang: false,
    keywords: ["analysis", "service", "precision", "health", "humility"],
  },
  {
    name: "Libra",
    symbol: "♎",
    nameZh: "天秤座",
    dateRange: ["23 Sep", "22 Oct"],
    element: "Air",
    modality: "Cardinal",
    rulingPlanet: "Venus",
    yang: true,
    keywords: ["balance", "harmony", "justice", "partnership", "aesthetics"],
  },
  {
    name: "Scorpio",
    symbol: "♏",
    nameZh: "天蝎座",
    dateRange: ["23 Oct", "21 Nov"],
    element: "Water",
    modality: "Fixed",
    rulingPlanet: ["Mars", "Pluto"],
    yang: false,
    keywords: ["transformation", "intensity", "secrecy", "power", "regeneration"],
  },
  {
    name: "Sagittarius",
    symbol: "♐",
    nameZh: "射手座",
    dateRange: ["22 Nov", "21 Dec"],
    element: "Fire",
    modality: "Mutable",
    rulingPlanet: "Jupiter",
    yang: true,
    keywords: ["exploration", "optimism", "freedom", "philosophy", "adventure"],
  },
  {
    name: "Capricorn",
    symbol: "♑",
    nameZh: "摩羯座",
    dateRange: ["22 Dec", "19 Jan"],
    element: "Earth",
    modality: "Cardinal",
    rulingPlanet: "Saturn",
    yang: false,
    keywords: ["ambition", "discipline", "responsibility", "persistence", "structure"],
  },
  {
    name: "Aquarius",
    symbol: "♒",
    nameZh: "水瓶座",
    dateRange: ["20 Jan", "18 Feb"],
    element: "Air",
    modality: "Fixed",
    rulingPlanet: ["Saturn", "Uranus"],
    yang: true,
    keywords: ["innovation", "humanitarianism", "independence", "rebellion", "vision"],
  },
  {
    name: "Pisces",
    symbol: "♓",
    nameZh: "双鱼座",
    dateRange: ["19 Feb", "20 Mar"],
    element: "Water",
    modality: "Mutable",
    rulingPlanet: ["Jupiter", "Neptune"],
    yang: false,
    keywords: ["compassion", "imagination", "spirituality", "sacrifice", "escapism"],
  },
];

// -----------------------------------------------------------------------------
// 12 Astrological Houses
// -----------------------------------------------------------------------------

export interface House {
  /** House number 1–12. */
  number: number;
  /** Traditional Latin name. */
  name: string;
  /** Chinese name. */
  nameZh: string;
  /** Primary life domain. */
  domain: string;
  /** 4–6 keywords for AI interpretation. */
  keywords: string[];
  /** Natural ruling sign. */
  naturalSign: string;
}

export const HOUSES: readonly House[] = [
  {
    number: 1,
    name: "House of Self",
    nameZh: "命宫",
    domain: "Identity, appearance, first impressions",
    keywords: ["self", "persona", "physical-body", "beginnings", "outlook"],
    naturalSign: "Aries",
  },
  {
    number: 2,
    name: "House of Value",
    nameZh: "财帛宫",
    domain: "Money, possessions, self-worth",
    keywords: ["resources", "values", "income", "security", "talents"],
    naturalSign: "Taurus",
  },
  {
    number: 3,
    name: "House of Communication",
    nameZh: "兄弟宫",
    domain: "Communication, siblings, short trips",
    keywords: ["learning", "speech", "writing", "neighbors", "local-travel"],
    naturalSign: "Gemini",
  },
  {
    number: 4,
    name: "House of Home",
    nameZh: "田宅宫",
    domain: "Home, family, roots, emotional foundation",
    keywords: ["mother", "ancestry", "nurture", "private-life", "real-estate"],
    naturalSign: "Cancer",
  },
  {
    number: 5,
    name: "House of Pleasure",
    nameZh: "子女宫",
    domain: "Creativity, romance, children, self-expression",
    keywords: ["play", "passion", "art", "speculation", "joy"],
    naturalSign: "Leo",
  },
  {
    number: 6,
    name: "House of Health",
    nameZh: "奴仆宫",
    domain: "Health, service, daily work, routines",
    keywords: ["wellness", "duty", "pets", "coworkers", "habits"],
    naturalSign: "Virgo",
  },
  {
    number: 7,
    name: "House of Partnership",
    nameZh: "夫妻宫",
    domain: "Marriage, partnerships, open enemies",
    keywords: ["commitment", "contracts", "one-on-one", "projection", "balance"],
    naturalSign: "Libra",
  },
  {
    number: 8,
    name: "House of Transformation",
    nameZh: "疾厄宫",
    domain: "Shared resources, death/rebirth, the occult",
    keywords: ["inheritance", "intimacy", "crisis", "regeneration", "mysteries"],
    naturalSign: "Scorpio",
  },
  {
    number: 9,
    name: "House of Philosophy",
    nameZh: "迁移宫",
    domain: "Higher education, travel, belief systems",
    keywords: ["wisdom", "law", "religion", "expansion", "foreign-cultures"],
    naturalSign: "Sagittarius",
  },
  {
    number: 10,
    name: "House of Career",
    nameZh: "官禄宫",
    domain: "Career, public image, authority, reputation",
    keywords: ["ambition", "achievement", "status", "vocation", "legacy"],
    naturalSign: "Capricorn",
  },
  {
    number: 11,
    name: "House of Community",
    nameZh: "福德宫",
    domain: "Friendships, groups, hopes, social causes",
    keywords: ["networks", "collective", "aspirations", "allies", "humanity"],
    naturalSign: "Aquarius",
  },
  {
    number: 12,
    name: "House of the Unconscious",
    nameZh: "相貌宫",
    domain: "Subconscious, secrets, isolation, spirituality",
    keywords: ["shadow", "surrender", "karma", "retreat", "hidden-enemies"],
    naturalSign: "Pisces",
  },
];

// -----------------------------------------------------------------------------
// 10 Planets (including luminaries)
// -----------------------------------------------------------------------------

export type PlanetCategory = "luminaries" | "personal" | "social" | "transpersonal";

export interface Planet {
  /** Planet name. */
  name: string;
  /** Unicode or ASCII symbol. */
  symbol: string;
  /** Chinese name. */
  nameZh: string;
  /** Astronomical category. */
  category: PlanetCategory;
  /** Primary archetype / principle. */
  principle: string;
  /** 5–7 keywords. */
  keywords: string[];
  /** Signs ruled (modern). */
  rulerships: string[];
  /** Approximate orbital period (days) or "—" for luminaries. */
  orbitalPeriod: string;
}

export const PLANETS: readonly Planet[] = [
  {
    name: "Sun",
    symbol: "☉",
    nameZh: "太阳",
    category: "luminaries",
    principle: "Core identity, vitality, conscious will",
    keywords: ["ego", "self-expression", "creativity", "leadership", "life-force", "purpose"],
    rulerships: ["Leo"],
    orbitalPeriod: "—",
  },
  {
    name: "Moon",
    symbol: "☽",
    nameZh: "月亮",
    category: "luminaries",
    principle: "Emotions, instincts, subconscious",
    keywords: ["feeling", "nurture", "memory", "mood", "habits", "intuition"],
    rulerships: ["Cancer"],
    orbitalPeriod: "—",
  },
  {
    name: "Mercury",
    symbol: "☿",
    nameZh: "水星",
    category: "personal",
    principle: "Communication, intellect, exchange",
    keywords: ["logic", "speech", "learning", "commerce", "adaptability", "curiosity"],
    rulerships: ["Gemini", "Virgo"],
    orbitalPeriod: "88",
  },
  {
    name: "Venus",
    symbol: "♀",
    nameZh: "金星",
    category: "personal",
    principle: "Love, beauty, attraction, values",
    keywords: ["harmony", "pleasure", "art", "relationships", "finances", "grace"],
    rulerships: ["Taurus", "Libra"],
    orbitalPeriod: "225",
  },
  {
    name: "Mars",
    symbol: "♂",
    nameZh: "火星",
    category: "personal",
    principle: "Action, desire, aggression, drive",
    keywords: ["assertion", "passion", "conflict", "courage", "ambition", "survival"],
    rulerships: ["Aries", "Scorpio"],
    orbitalPeriod: "687",
  },
  {
    name: "Jupiter",
    symbol: "♃",
    nameZh: "木星",
    category: "social",
    principle: "Expansion, luck, wisdom, growth",
    keywords: ["optimism", "abundance", "philosophy", "travel", "faith", "generosity"],
    rulerships: ["Sagittarius", "Pisces"],
    orbitalPeriod: "4333",
  },
  {
    name: "Saturn",
    symbol: "♄",
    nameZh: "土星",
    category: "social",
    principle: "Structure, limitation, discipline, karma",
    keywords: ["responsibility", "maturity", "boundaries", "time", "perseverance", "authority"],
    rulerships: ["Capricorn", "Aquarius"],
    orbitalPeriod: "10759",
  },
  {
    name: "Uranus",
    symbol: "♅",
    nameZh: "天王星",
    category: "transpersonal",
    principle: "Revolution, innovation, sudden change",
    keywords: ["awakening", "freedom", "eccentricity", "technology", "rebellion", "breakthrough"],
    rulerships: ["Aquarius"],
    orbitalPeriod: "30687",
  },
  {
    name: "Neptune",
    symbol: "♆",
    nameZh: "海王星",
    category: "transpersonal",
    principle: "Dreams, illusion, transcendence, unity",
    keywords: ["inspiration", "mysticism", "fantasy", "compassion", "dissolution", "glamour"],
    rulerships: ["Pisces"],
    orbitalPeriod: "60190",
  },
  {
    name: "Pluto",
    symbol: "♇",
    nameZh: "冥王星",
    category: "transpersonal",
    principle: "Transformation, power, death and rebirth",
    keywords: ["intensity", "control", "shadow", "regeneration", "truth", "evolution"],
    rulerships: ["Scorpio"],
    orbitalPeriod: "90560",
  },
];

// -----------------------------------------------------------------------------
// 5 Major Aspects
// -----------------------------------------------------------------------------

export interface Aspect {
  /** Aspect name. */
  name: string;
  /** Unicode symbol. */
  symbol: string;
  /** Chinese name. */
  nameZh: string;
  /** Angular separation in degrees. */
  angle: number;
  /** Typical orb of influence in degrees (±). */
  orb: number;
  /** Nature: "harmonious" or "challenging" or "neutral". */
  nature: "harmonious" | "challenging" | "neutral";
  /** Concise interpretive meaning for AI. */
  meaning: string;
}

export const ASPECTS: readonly Aspect[] = [
  {
    name: "Conjunction",
    symbol: "☌",
    nameZh: "合相",
    angle: 0,
    orb: 8,
    nature: "neutral",
    meaning:
      "Planetary energies merge and intensify each other. The most powerful aspect — can be harmonious or challenging depending on the planets involved. Represents fusion, new beginnings, and concentrated force.",
  },
  {
    name: "Opposition",
    symbol: "☍",
    nameZh: "对冲",
    angle: 180,
    orb: 8,
    nature: "challenging",
    meaning:
      "Polarity and tension between two forces pulling in opposite directions. Creates awareness through projection and relationship dynamics. Demands integration, compromise, and balance.",
  },
  {
    name: "Trine",
    symbol: "△",
    nameZh: "三合",
    angle: 120,
    orb: 8,
    nature: "harmonious",
    meaning:
      "Effortless flow and natural talent between planets in the same element. Indicates ease, creativity, and gifts — but can lead to complacency if not consciously activated.",
  },
  {
    name: "Square",
    symbol: "□",
    nameZh: "刑克",
    angle: 90,
    orb: 8,
    nature: "challenging",
    meaning:
      "Internal friction and dynamic tension that drives growth through struggle. The engine of achievement — discomfort that forces action, adaptation, and breakthrough.",
  },
  {
    name: "Sextile",
    symbol: "⚹",
    nameZh: "六合",
    angle: 60,
    orb: 6,
    nature: "harmonious",
    meaning:
      "Opportunity through complementary elements. Requires conscious effort to unlock its potential — a gentle nudge rather than an overwhelming force. Favors communication and cooperation.",
  },
];

// -----------------------------------------------------------------------------
// Tarot — 78 Cards
// -----------------------------------------------------------------------------

export type TarotSuit = "major" | "wands" | "cups" | "swords" | "pentacles";
export type MinorSuit = "wands" | "cups" | "swords" | "pentacles";
export type TarotArcana = "major" | "minor";
export type TarotOrientation = "upright" | "reversed";

export interface TarotCard {
  /** Unique machine-readable key. */
  key: string;
  /** Card number within its suit. Major Arcana uses 0–21. */
  number: number;
  /** Display name. */
  name: string;
  /** Chinese name. */
  nameZh: string;
  /** Suit identifier. */
  suit: TarotSuit;
  /** Major or Minor Arcana. */
  arcana: TarotArcana;
  /** Keywords for upright reading (3–5). */
  uprightKeywords: string[];
  /** Keywords for reversed reading (3–5). */
  reversedKeywords: string[];
}

// ---- Major Arcana (22 cards) ----

const MAJOR_ARCANA: readonly TarotCard[] = [
  {
    key: "the-fool",
    number: 0,
    name: "The Fool",
    nameZh: "愚者",
    suit: "major",
    arcana: "major",
    uprightKeywords: ["new-beginnings", "spontaneity", "innocence", "leap-of-faith"],
    reversedKeywords: ["recklessness", "risk-aversion", "naivety", "holding-back"],
  },
  {
    key: "the-magician",
    number: 1,
    name: "The Magician",
    nameZh: "魔术师",
    suit: "major",
    arcana: "major",
    uprightKeywords: ["manifestation", "power", "skill", "concentration", "resourcefulness"],
    reversedKeywords: ["manipulation", "untapped-potential", "trickery", "scattered"],
  },
  {
    key: "the-high-priestess",
    number: 2,
    name: "The High Priestess",
    nameZh: "女祭司",
    suit: "major",
    arcana: "major",
    uprightKeywords: ["intuition", "mystery", "subconscious", "inner-knowledge", "stillness"],
    reversedKeywords: ["secrets-revealed", "disconnection", "silence-broken", "superficiality"],
  },
  {
    key: "the-empress",
    number: 3,
    name: "The Empress",
    nameZh: "皇后",
    suit: "major",
    arcana: "major",
    uprightKeywords: ["abundance", "fertility", "nature", "nurture", "sensuality"],
    reversedKeywords: ["neglect", "creative-block", "dependence", "scarcity"],
  },
  {
    key: "the-emperor",
    number: 4,
    name: "The Emperor",
    nameZh: "皇帝",
    suit: "major",
    arcana: "major",
    uprightKeywords: ["authority", "structure", "discipline", "leadership", "stability"],
    reversedKeywords: ["tyranny", "rigidity", "abuse-of-power", "rebellion"],
  },
  {
    key: "the-hierophant",
    number: 5,
    name: "The Hierophant",
    nameZh: "教皇",
    suit: "major",
    arcana: "major",
    uprightKeywords: ["tradition", "spiritual-guidance", "conformity", "education", "belief"],
    reversedKeywords: ["unconventionality", "dogma", "rebellion", "personal-truth"],
  },
  {
    key: "the-lovers",
    number: 6,
    name: "The Lovers",
    nameZh: "恋人",
    suit: "major",
    arcana: "major",
    uprightKeywords: ["harmony", "choice", "union", "alignment", "passion"],
    reversedKeywords: ["disharmony", "imbalance", "misalignment", "temptation", "separation"],
  },
  {
    key: "the-chariot",
    number: 7,
    name: "The Chariot",
    nameZh: "战车",
    suit: "major",
    arcana: "major",
    uprightKeywords: ["willpower", "victory", "determination", "control", "drive"],
    reversedKeywords: ["self-doubt", "surrender", "aggression", "loss-of-direction"],
  },
  {
    key: "strength",
    number: 8,
    name: "Strength",
    nameZh: "力量",
    suit: "major",
    arcana: "major",
    uprightKeywords: ["courage", "inner-strength", "patience", "compassion", "resilience"],
    reversedKeywords: ["self-doubt", "raw-emotion", "weakness", "insecurity"],
  },
  {
    key: "the-hermit",
    number: 9,
    name: "The Hermit",
    nameZh: "隐者",
    suit: "major",
    arcana: "major",
    uprightKeywords: ["introspection", "solitude", "wisdom", "guidance", "inner-light"],
    reversedKeywords: ["isolation", "loneliness", "withdrawal", "lost", "anti-social"],
  },
  {
    key: "wheel-of-fortune",
    number: 10,
    name: "Wheel of Fortune",
    nameZh: "命运之轮",
    suit: "major",
    arcana: "major",
    uprightKeywords: ["change", "cycles", "destiny", "luck", "turning-point"],
    reversedKeywords: ["bad-luck", "resistance", "setbacks", "unwelcome-change"],
  },
  {
    key: "justice",
    number: 11,
    name: "Justice",
    nameZh: "正义",
    suit: "major",
    arcana: "major",
    uprightKeywords: ["fairness", "truth", "accountability", "cause-effect", "clarity"],
    reversedKeywords: ["injustice", "dishonesty", "avoidance", "unfairness", "bias"],
  },
  {
    key: "the-hanged-man",
    number: 12,
    name: "The Hanged Man",
    nameZh: "倒吊人",
    suit: "major",
    arcana: "major",
    uprightKeywords: ["surrender", "new-perspective", "pause", "sacrifice", "letting-go"],
    reversedKeywords: ["stalling", "resistance", "martyrdom", "indecision"],
  },
  {
    key: "death",
    number: 13,
    name: "Death",
    nameZh: "死神",
    suit: "major",
    arcana: "major",
    uprightKeywords: ["transformation", "endings", "release", "rebirth", "metamorphosis"],
    reversedKeywords: ["stagnation", "fear-of-change", "resistance", "decay"],
  },
  {
    key: "temperance",
    number: 14,
    name: "Temperance",
    nameZh: "节制",
    suit: "major",
    arcana: "major",
    uprightKeywords: ["balance", "moderation", "patience", "harmony", "alchemy"],
    reversedKeywords: ["excess", "imbalance", "hastiness", "over-indulgence", "friction"],
  },
  {
    key: "the-devil",
    number: 15,
    name: "The Devil",
    nameZh: "恶魔",
    suit: "major",
    arcana: "major",
    uprightKeywords: ["bondage", "materialism", "shadow", "obsession", "temptation"],
    reversedKeywords: ["liberation", "detachment", "breaking-free", "reclaiming-power"],
  },
  {
    key: "the-tower",
    number: 16,
    name: "The Tower",
    nameZh: "高塔",
    suit: "major",
    arcana: "major",
    uprightKeywords: ["upheaval", "revelation", "sudden-change", "destruction", "awakening"],
    reversedKeywords: ["avoiding-disaster", "resisting-change", "delayed-collapse", "fear"],
  },
  {
    key: "the-star",
    number: 17,
    name: "The Star",
    nameZh: "星星",
    suit: "major",
    arcana: "major",
    uprightKeywords: ["hope", "healing", "inspiration", "renewal", "serenity"],
    reversedKeywords: ["despair", "disconnection", "hopelessness", "self-doubt", "darkness"],
  },
  {
    key: "the-moon",
    number: 18,
    name: "The Moon",
    nameZh: "月亮",
    suit: "major",
    arcana: "major",
    uprightKeywords: ["illusion", "intuition", "subconscious", "fear", "mystery"],
    reversedKeywords: ["clarity", "confusion-lifting", "truth-revealed", "repression"],
  },
  {
    key: "the-sun",
    number: 19,
    name: "The Sun",
    nameZh: "太阳",
    suit: "major",
    arcana: "major",
    uprightKeywords: ["joy", "vitality", "success", "celebration", "enlightenment"],
    reversedKeywords: ["temporary-setback", "dimmed-joy", "pessimism", "blocked-creativity"],
  },
  {
    key: "judgement",
    number: 20,
    name: "Judgement",
    nameZh: "审判",
    suit: "major",
    arcana: "major",
    uprightKeywords: ["reckoning", "rebirth", "calling", "absolution", "awakening"],
    reversedKeywords: ["self-doubt", "refusal", "guilt", "unwillingness-to-learn"],
  },
  {
    key: "the-world",
    number: 21,
    name: "The World",
    nameZh: "世界",
    suit: "major",
    arcana: "major",
    uprightKeywords: ["completion", "wholeness", "fulfillment", "achievement", "integration"],
    reversedKeywords: ["incompletion", "stagnation", "unfinished-business", "delayed-success"],
  },
];

// ---- Minor Arcana (56 cards) ----

interface SuitDef {
  suit: MinorSuit;
  nameZh: string;
  element: string;
  domain: string;
}

const SUITS: readonly SuitDef[] = [
  { suit: "wands", nameZh: "权杖", element: "Fire", domain: "Creativity, action, passion, career" },
  { suit: "cups", nameZh: "圣杯", element: "Water", domain: "Emotions, relationships, intuition" },
  { suit: "swords", nameZh: "宝剑", element: "Air", domain: "Intellect, conflict, decision-making" },
  { suit: "pentacles", nameZh: "星币", element: "Earth", domain: "Material world, health, finances" },
];

const RANKS: readonly {
  rank: string;
  nameZh: string;
  number: number;
}[] = [
  { rank: "Ace", nameZh: "首牌", number: 1 },
  { rank: "Two", nameZh: "二", number: 2 },
  { rank: "Three", nameZh: "三", number: 3 },
  { rank: "Four", nameZh: "四", number: 4 },
  { rank: "Five", nameZh: "五", number: 5 },
  { rank: "Six", nameZh: "六", number: 6 },
  { rank: "Seven", nameZh: "七", number: 7 },
  { rank: "Eight", nameZh: "八", number: 8 },
  { rank: "Nine", nameZh: "九", number: 9 },
  { rank: "Ten", nameZh: "十", number: 10 },
  { rank: "Page", nameZh: "侍从", number: 11 },
  { rank: "Knight", nameZh: "骑士", number: 12 },
  { rank: "Queen", nameZh: "皇后", number: 13 },
  { rank: "King", nameZh: "国王", number: 14 },
];

// Upright and reversed keywords for every rank × suit combination.
// Indexed as KEYWORDS[suit][rank] = { upright: string[], reversed: string[] }.
const MINOR_KEYWORDS: Record<
  MinorSuit,
  Record<string, { upright: string[]; reversed: string[] }>
> = {
  wands: {
    Ace: {
      upright: ["inspiration", "new-venture", "potential", "creativity", "spark"],
      reversed: ["delayed-start", "lack-of-direction", "missed-opportunity"],
    },
    Two: {
      upright: ["planning", "future-vision", "decision", "ambition", "progress"],
      reversed: ["indecision", "fear-of-unknown", "poor-planning", "overwhelm"],
    },
    Three: {
      upright: ["expansion", "foresight", "momentum", "preparation", "growth"],
      reversed: ["setbacks", "delays", "frustration", "lack-of-progress"],
    },
    Four: {
      upright: ["celebration", "harmony", "stability", "homecoming", "foundation"],
      reversed: ["instability", "conflict", "disruption", "restlessness"],
    },
    Five: {
      upright: ["competition", "conflict", "tension", "challenge", "rivalry"],
      reversed: ["conflict-avoidance", "truce", "inner-struggle", "compromise"],
    },
    Six: {
      upright: ["victory", "recognition", "success", "confidence", "acclaim"],
      reversed: ["failure", "fall-from-grace", "arrogance", "rejection"],
    },
    Seven: {
      upright: ["defensiveness", "perseverance", "standing-ground", "courage"],
      reversed: ["being-overwhelmed", "giving-up", "exhaustion", "self-doubt"],
    },
    Eight: {
      upright: ["speed", "momentum", "rapid-action", "news", "movement"],
      reversed: ["delays", "frustration", "chaos", "misalignment"],
    },
    Nine: {
      upright: ["resilience", "perseverance", "last-stand", "courage", "determination"],
      reversed: ["burnout", "exhaustion", "giving-up", "paranoia"],
    },
    Ten: {
      upright: ["burden", "responsibility", "accomplishment", "hard-work", "duty"],
      reversed: ["overload", "delegation-failure", "burnout", "letting-go-of-burdens"],
    },
    Page: {
      upright: ["enthusiasm", "exploration", "new-idea", "free-spirit", "adventure"],
      reversed: ["lack-of-direction", "hastiness", "unfocused-energy", "setbacks"],
    },
    Knight: {
      upright: ["boldness", "impulsiveness", "adventure", "passion", "departure"],
      reversed: ["recklessness", "haste", "burnout", "scattered-energy"],
    },
    Queen: {
      upright: ["confidence", "warmth", "determination", "vibrancy", "independence"],
      reversed: ["jealousy", "selfishness", "demanding", "temper", "insecurity"],
    },
    King: {
      upright: ["leadership", "vision", "entrepreneurship", "honor", "mastery"],
      reversed: ["tyranny", "unrealistic-expectations", "abuse-of-power", "impulsiveness"],
    },
  },
  cups: {
    Ace: {
      upright: ["new-love", "emotional-awakening", "joy", "intuition", "overflow"],
      reversed: ["emotional-block", "emptiness", "repressed-feelings", "self-love-deficit"],
    },
    Two: {
      upright: ["union", "partnership", "mutual-love", "connection", "harmony"],
      reversed: ["breakup", "imbalance", "separation", "broken-trust"],
    },
    Three: {
      upright: ["celebration", "friendship", "community", "gratitude", "abundance"],
      reversed: ["overindulgence", "gossip", "isolation", "excess"],
    },
    Four: {
      upright: ["apathy", "contemplation", "discontent", "withdrawal", "missed-opportunities"],
      reversed: ["renewed-motivation", "clarity", "seizing-opportunities", "engagement"],
    },
    Five: {
      upright: ["loss", "grief", "disappointment", "regret", "despair"],
      reversed: ["acceptance", "recovery", "moving-on", "hope", "lessons-learned"],
    },
    Six: {
      upright: ["nostalgia", "memories", "reunion", "childhood", "innocence"],
      reversed: ["living-in-past", "stuck", "disconnection", "unrealistic-expectations"],
    },
    Seven: {
      upright: ["illusion", "fantasy", "choices", "wishful-thinking", "imagination"],
      reversed: ["clarity", "realism", "decisiveness", "grounded-choice"],
    },
    Eight: {
      upright: ["departure", "withdrawal", "searching", "transition", "abandonment"],
      reversed: ["avoidance", "fear-of-change", "aimlessness", "returning"],
    },
    Nine: {
      upright: ["wish-fulfilled", "contentment", "gratitude", "emotional-peace", "satisfaction"],
      reversed: ["dissatisfaction", "greed", "ungratefulness", "materialism"],
    },
    Ten: {
      upright: ["emotional-fulfillment", "harmony", "family-joy", "blessings", "love"],
      reversed: ["broken-family", "disharmony", "dysfunction", "divorce"],
    },
    Page: {
      upright: ["creativity", "intuition", "sensitivity", "new-feelings", "imagination"],
      reversed: ["emotional-immaturity", "escapism", "insecure", "creative-block"],
    },
    Knight: {
      upright: ["romance", "charm", "pursuit", "imagination", "proposal"],
      reversed: ["moodiness", "unrealistic-ideals", "deception", "emotional-withdrawal"],
    },
    Queen: {
      upright: ["compassion", "empathy", "emotional-security", "nurture", "intuition"],
      reversed: ["codependency", "martyrdom", "emotional-fragility", "manipulation"],
    },
    King: {
      upright: ["emotional-mastery", "diplomacy", "compassion", "tolerance", "wisdom"],
      reversed: ["emotional-manipulation", "moodiness", "repression", "coldness"],
    },
  },
  swords: {
    Ace: {
      upright: ["clarity", "truth", "breakthrough", "mental-sharpness", "justice"],
      reversed: ["confusion", "misinformation", "brutal-honesty", "clouded-judgment"],
    },
    Two: {
      upright: ["indecision", "stalemate", "difficult-choice", "balance", "paralysis"],
      reversed: ["information-overload", "false-choice", "deception", "relief-from-anxiety"],
    },
    Three: {
      upright: ["heartbreak", "betrayal", "grief", "sorrow", "pain"],
      reversed: ["recovery", "forgiveness", "healing", "release", "acceptance"],
    },
    Four: {
      upright: ["rest", "retreat", "introspection", "recuperation", "solitude"],
      reversed: ["restlessness", "burnout", "forced-rest", "insomnia"],
    },
    Five: {
      upright: ["defeat", "conflict", "loss", "humiliation", "win-at-all-costs"],
      reversed: ["reconciliation", "compromise", "peace", "moving-on"],
    },
    Six: {
      upright: ["transition", "moving-forward", "letting-go", "journey", "passage"],
      reversed: ["stuck", "emotional-baggage", "unresolved-past", "fear-of-change"],
    },
    Seven: {
      upright: ["deceit", "strategy", "theft", "cunning", "secrecy"],
      reversed: ["confession", "exposure", "coming-clean", "accountability"],
    },
    Eight: {
      upright: ["limitation", "imprisonment", "self-restriction", "powerlessness", "fear"],
      reversed: ["liberation", "freedom", "new-perspective", "self-empowerment"],
    },
    Nine: {
      upright: ["anxiety", "nightmares", "worry", "guilt", "overthinking"],
      reversed: ["release", "hope", "recovery", "facing-fears", "inner-peace"],
    },
    Ten: {
      upright: ["endings", "defeat", "rock-bottom", "crisis", "finality"],
      reversed: ["recovery", "regeneration", "resistance-to-endings", "inevitable-change"],
    },
    Page: {
      upright: ["curiosity", "vigilance", "communication", "new-ideas", "intellect"],
      reversed: ["gossip", "hastiness", "mental-scatter", "cynicism"],
    },
    Knight: {
      upright: ["action", "determination", "ambition", "speed", "conviction"],
      reversed: ["recklessness", "aggression", "haste", "chaos", "burnout"],
    },
    Queen: {
      upright: ["discernment", "independence", "perception", "wit", "wisdom"],
      reversed: ["coldness", "bitterness", "judgment", "isolation", "manipulation"],
    },
    King: {
      upright: ["authority", "clarity", "truth", "intellect", "discipline"],
      reversed: ["abuse-of-power", "manipulation", "ruthlessness", "cold-logic"],
    },
  },
  pentacles: {
    Ace: {
      upright: ["prosperity", "new-opportunity", "manifestation", "abundance", "seed"],
      reversed: ["missed-chance", "greed", "financial-loss", "poor-planning"],
    },
    Two: {
      upright: ["balance", "adaptability", "juggling", "time-management", "flexibility"],
      reversed: ["overextension", "disorganization", "financial-imbalance", "overwhelm"],
    },
    Three: {
      upright: ["teamwork", "skill", "collaboration", "craftsmanship", "mastery"],
      reversed: ["lack-of-teamwork", "mediocrity", "poor-quality", "disunity"],
    },
    Four: {
      upright: ["security", "stability", "miserliness", "possessiveness", "control"],
      reversed: ["generosity", "openness", "financial-loss", "instability", "letting-go"],
    },
    Five: {
      upright: ["poverty", "isolation", "hardship", "exclusion", "insecurity"],
      reversed: ["recovery", "new-opportunities", "spiritual-wealth", "inclusion"],
    },
    Six: {
      upright: ["generosity", "charity", "sharing", "receiving", "gratitude"],
      reversed: ["greed", "selfishness", "power-dynamic", "strings-attached", "debt"],
    },
    Seven: {
      upright: ["patience", "assessment", "reflection", "slow-growth", "investment"],
      reversed: ["impatience", "wasted-effort", "unfinished-work", "delayed-rewards"],
    },
    Eight: {
      upright: ["diligence", "craftsmanship", "skill-building", "dedication", "focus"],
      reversed: ["perfectionism", "monotony", "boredom", "lack-of-motivation"],
    },
    Nine: {
      upright: ["abundance", "independence", "luxury", "self-sufficiency", "reward"],
      reversed: ["overreliance", "financial-setback", "instability", "lost-value"],
    },
    Ten: {
      upright: ["legacy", "wealth", "family", "inheritance", "long-term-success"],
      reversed: ["family-conflict", "financial-failure", "loss-of-heritage", "burden"],
    },
    Page: {
      upright: ["study", "ambition", "diligence", "new-skill", "grounded-goals"],
      reversed: ["laziness", "procrastination", "lack-of-focus", "shortcuts"],
    },
    Knight: {
      upright: ["efficiency", "routine", "steadfastness", "reliability", "patience"],
      reversed: ["boredom", "stagnation", "dogmatism", "inertia", "laziness"],
    },
    Queen: {
      upright: ["nurturing", "practicality", "abundance", "warmth", "security"],
      reversed: ["financial-dependence", "neglect", "workaholic", "insecurity"],
    },
    King: {
      upright: ["prosperity", "stewardship", "security", "ambition", "discipline"],
      reversed: ["greed", "corruption", "materialism", "exploitation", "indulgence"],
    },
  },
};

function buildMinorArcana(): readonly TarotCard[] {
  const cards: TarotCard[] = [];

  for (const suit of SUITS) {
    for (const rank of RANKS) {
      const kw = MINOR_KEYWORDS[suit.suit]?.[rank.rank];
      if (!kw) {
        throw new Error(`Missing keywords for ${rank.rank} of ${suit.suit}`);
      }
      cards.push({
        key: `${rank.rank.toLowerCase()}-of-${suit.suit}`,
        number: rank.number,
        name: `${rank.rank} of ${suit.suit.charAt(0).toUpperCase() + suit.suit.slice(1)}`,
        nameZh: `${suit.nameZh}${rank.nameZh}`,
        suit: suit.suit,
        arcana: "minor",
        uprightKeywords: kw.upright,
        reversedKeywords: kw.reversed,
      });
    }
  }

  return cards;
}

const MINOR_ARCANA: readonly TarotCard[] = buildMinorArcana();

// ---- Combined 78-card deck ----

/** All 78 tarot cards: 22 Major Arcana + 56 Minor Arcana. */
export const TAROT_CARDS: readonly TarotCard[] = [...MAJOR_ARCANA, ...MINOR_ARCANA];

/**
 * Lookup map: card key → TarotCard.
 * Useful for fast O(1) lookups during rendering or interpretation.
 */
export const TAROT_CARD_MAP: Readonly<Record<string, TarotCard>> =
  Object.freeze(
    Object.fromEntries(TAROT_CARDS.map((c) => [c.key, c]))
  );

// ---- Convenience exports ----

/** Major Arcana only (22 cards). */
export const TAROT_MAJOR_ARCANA: readonly TarotCard[] = MAJOR_ARCANA;

/** Minor Arcana only (56 cards). */
export const TAROT_MINOR_ARCANA: readonly TarotCard[] = MINOR_ARCANA;

/** Minor Arcana grouped by suit. */
export const TAROT_BY_SUIT: Readonly<
  Record<TarotSuit, readonly TarotCard[]>
> = Object.freeze({
  major: MAJOR_ARCANA,
  wands: MINOR_ARCANA.filter((c) => c.suit === "wands"),
  cups: MINOR_ARCANA.filter((c) => c.suit === "cups"),
  swords: MINOR_ARCANA.filter((c) => c.suit === "swords"),
  pentacles: MINOR_ARCANA.filter((c) => c.suit === "pentacles"),
});

// ---- Utility helpers ----

/** Return a ZodiacSign by English name (case-insensitive). */
export function getZodiacSign(name: string): ZodiacSign | undefined {
  return ZODIAC_SIGNS.find(
    (s) => s.name.toLowerCase() === name.toLowerCase()
  );
}

/** Return a Planet by English name (case-insensitive). */
export function getPlanet(name: string): Planet | undefined {
  return PLANETS.find(
    (p) => p.name.toLowerCase() === name.toLowerCase()
  );
}

/** Return an Aspect by English name (case-insensitive). */
export function getAspect(name: string): Aspect | undefined {
  return ASPECTS.find(
    (a) => a.name.toLowerCase() === name.toLowerCase()
  );
}

/** Return a TarotCard by its unique key. */
export function getTarotCard(key: string): TarotCard | undefined {
  return TAROT_CARD_MAP[key];
}
