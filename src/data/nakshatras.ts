// =============================================================================
// divination-platform — 27 Vedic Nakshatras (Lunar Mansions)
// =============================================================================
//
// Each Nakshatra covers 13°20′ of the sidereal zodiac (360° ÷ 27).
// Together they form the backbone of Vedic astrology (Jyotisha),
// used for muhurta (electional), natal chart interpretation, and
// AI-driven divination readings.
//
// =============================================================================

// -----------------------------------------------------------------------------
// Supporting enums
// -----------------------------------------------------------------------------

/** Temperament classification (gana). */
export type Gana = "deva" | "manushya" | "rakshasa";

/** Ayurvedic constitution type associated with the nakshatra. */
export type Nadi = "kapha" | "pitta" | "vata";

/** Life aim (purushartha). */
export type Motivation = "dharma" | "artha" | "kama" | "moksha";

// -----------------------------------------------------------------------------
// Nakshatra type
// -----------------------------------------------------------------------------

export interface NakshatraDegree {
  /** Absolute degree within the 360° sidereal zodiac (0–360). */
  start: number;
  /** Absolute degree within the 360° sidereal zodiac (0–360). */
  end: number;
}

export interface Nakshatra {
  /** Ordinal position 1–27. */
  id: number;

  /** Sanskrit name in IAST transliteration. */
  name: string;

  /** English translation of the name. */
  translation: string;

  /** Degree span within the sidereal zodiac. */
  degrees: NakshatraDegree;

  /** Ruling planet (graha) that governs this nakshatra. */
  rulingPlanet:
    | "Ketu"
    | "Venus"
    | "Sun"
    | "Moon"
    | "Mars"
    | "Rahu"
    | "Jupiter"
    | "Saturn"
    | "Mercury";

  /** Visual or ritual symbol. */
  symbol: string;

  /** Presiding deity (Vedic god/goddess). */
  deity: string;

  /** Temperament classification. */
  gana: Gana;

  /** Ayurvedic constitution association. */
  nadi: Nadi;

  /** Primary life aim / purushartha. */
  motivation: Motivation;

  /**
   * Interpretive keywords in English.
   * Used for AI-assisted chart readings and visual labelling.
   */
  keywords: string[];
}

// -----------------------------------------------------------------------------
// The 27 Nakshatras
// -----------------------------------------------------------------------------

export const NAKSHATRAS: readonly Nakshatra[] = [
  // ===========================================================================
  // 1. ASHWINI — 0°00′ – 13°20′ Aries
  // ===========================================================================
  {
    id: 1,
    name: "Ashwini",
    translation: "The Horse Tamer",
    degrees: { start: 0, end: 13.333 },
    rulingPlanet: "Ketu",
    symbol: "Horse's head",
    deity: "Ashwini Kumaras",
    gana: "deva",
    nadi: "vata",
    motivation: "dharma",
    keywords: [
      "swiftness",
      "healing",
      "initiation",
      "energy",
      "pioneering",
      "youthful",
      "impulsive",
      "therapeutic",
      "speed",
    ],
  },

  // ===========================================================================
  // 2. BHARANI — 13°20′ – 26°40′ Aries
  // ===========================================================================
  {
    id: 2,
    name: "Bharani",
    translation: "The Bearer",
    degrees: { start: 13.333, end: 26.667 },
    rulingPlanet: "Venus",
    symbol: "Yoni (vulva)",
    deity: "Yama",
    gana: "manushya",
    nadi: "pitta",
    motivation: "artha",
    keywords: [
      "restraint",
      "transformation",
      "birth",
      "death",
      "discipline",
      "creativity",
      "nurturing",
      "intensity",
      "fertility",
    ],
  },

  // ===========================================================================
  // 3. KRITTIKA — 26°40′ Aries – 10°00′ Taurus
  // ===========================================================================
  {
    id: 3,
    name: "Krittika",
    translation: "The Cutter",
    degrees: { start: 26.667, end: 40 },
    rulingPlanet: "Sun",
    symbol: "Razor or flame",
    deity: "Agni",
    gana: "rakshasa",
    nadi: "kapha",
    motivation: "kama",
    keywords: [
      "sharpness",
      "purification",
      "determination",
      "fiery",
      "critical",
      "nourishing",
      "protective",
      "tenacity",
      "ambition",
    ],
  },

  // ===========================================================================
  // 4. ROHINI — 10°00′ – 23°20′ Taurus
  // ===========================================================================
  {
    id: 4,
    name: "Rohini",
    translation: "The Red One",
    degrees: { start: 40, end: 53.333 },
    rulingPlanet: "Moon",
    symbol: "Chariot or ox cart",
    deity: "Brahma / Prajapati",
    gana: "manushya",
    nadi: "kapha",
    motivation: "kama",
    keywords: [
      "growth",
      "beauty",
      "sensuality",
      "fertility",
      "charm",
      "materialism",
      "nurture",
      "creativity",
      "magnetism",
    ],
  },

  // ===========================================================================
  // 5. MRIGASHIRA — 23°20′ Taurus – 6°40′ Gemini
  // ===========================================================================
  {
    id: 5,
    name: "Mrigashira",
    translation: "The Deer's Head",
    degrees: { start: 53.333, end: 66.667 },
    rulingPlanet: "Mars",
    symbol: "Deer's head",
    deity: "Soma",
    gana: "deva",
    nadi: "pitta",
    motivation: "kama",
    keywords: [
      "seeking",
      "curiosity",
      "gentleness",
      "restlessness",
      "inquiry",
      "search",
      "beauty",
      "fickleness",
      "exploration",
    ],
  },

  // ===========================================================================
  // 6. ARDRA — 6°40′ – 20°00′ Gemini
  // ===========================================================================
  {
    id: 6,
    name: "Ardra",
    translation: "The Moist One",
    degrees: { start: 66.667, end: 80 },
    rulingPlanet: "Rahu",
    symbol: "Teardrop or diamond",
    deity: "Rudra",
    gana: "manushya",
    nadi: "vata",
    motivation: "artha",
    keywords: [
      "storm",
      "destruction",
      "clarity",
      "emotional",
      "transformation",
      "intellect",
      "turbulence",
      "insight",
      "renewal",
    ],
  },

  // ===========================================================================
  // 7. PUNARVASU — 20°00′ Gemini – 3°20′ Cancer
  // ===========================================================================
  {
    id: 7,
    name: "Punarvasu",
    translation: "The Return of Light",
    degrees: { start: 80, end: 93.333 },
    rulingPlanet: "Jupiter",
    symbol: "Bow and quiver",
    deity: "Aditi",
    gana: "deva",
    nadi: "vata",
    motivation: "artha",
    keywords: [
      "renewal",
      "hope",
      "resilience",
      "abundance",
      "nurturing",
      "optimism",
      "return",
      "devotion",
      "generosity",
    ],
  },

  // ===========================================================================
  // 8. PUSHYA — 3°20′ – 16°40′ Cancer
  // ===========================================================================
  {
    id: 8,
    name: "Pushya",
    translation: "The Nourisher",
    degrees: { start: 93.333, end: 106.667 },
    rulingPlanet: "Saturn",
    symbol: "Cow's udder or lotus",
    deity: "Brihaspati",
    gana: "deva",
    nadi: "pitta",
    motivation: "dharma",
    keywords: [
      "nourishment",
      "wisdom",
      "prosperity",
      "spirituality",
      "teaching",
      "benevolence",
      "structure",
      "sattva",
      "auspiciousness",
    ],
  },

  // ===========================================================================
  // 9. ASHLESHA — 16°40′ – 30°00′ Cancer
  // ===========================================================================
  {
    id: 9,
    name: "Ashlesha",
    translation: "The Entwiner",
    degrees: { start: 106.667, end: 120 },
    rulingPlanet: "Mercury",
    symbol: "Coiled serpent",
    deity: "Sarpa / Nagas",
    gana: "rakshasa",
    nadi: "kapha",
    motivation: "dharma",
    keywords: [
      "mystery",
      "seduction",
      "cunning",
      "intuition",
      "transformation",
      "occult",
      "psychological",
      "penetrating",
      "healing-wisdom",
    ],
  },

  // ===========================================================================
  // 10. MAGHA — 0°00′ – 13°20′ Leo
  // ===========================================================================
  {
    id: 10,
    name: "Magha",
    translation: "The Mighty One",
    degrees: { start: 120, end: 133.333 },
    rulingPlanet: "Ketu",
    symbol: "Royal throne",
    deity: "Pitris (ancestors)",
    gana: "rakshasa",
    nadi: "kapha",
    motivation: "artha",
    keywords: [
      "authority",
      "ancestry",
      "power",
      "tradition",
      "leadership",
      "pride",
      "ceremony",
      "karma",
      "lineage",
    ],
  },

  // ===========================================================================
  // 11. PURVA PHALGUNI — 13°20′ – 26°40′ Leo
  // ===========================================================================
  {
    id: 11,
    name: "Purva Phalguni",
    translation: "The First Reddish One",
    degrees: { start: 133.333, end: 146.667 },
    rulingPlanet: "Venus",
    symbol: "Front legs of a bed / hammock",
    deity: "Bhaga",
    gana: "manushya",
    nadi: "pitta",
    motivation: "kama",
    keywords: [
      "pleasure",
      "creativity",
      "romance",
      "leisure",
      "charm",
      "prosperity",
      "indulgence",
      "art",
      "relaxation",
    ],
  },

  // ===========================================================================
  // 12. UTTARA PHALGUNI — 26°40′ Leo – 10°00′ Virgo
  // ===========================================================================
  {
    id: 12,
    name: "Uttara Phalguni",
    translation: "The Latter Reddish One",
    degrees: { start: 146.667, end: 160 },
    rulingPlanet: "Sun",
    symbol: "Rear legs of a bed / cot",
    deity: "Aryaman",
    gana: "manushya",
    nadi: "vata",
    motivation: "kama",
    keywords: [
      "partnership",
      "commitment",
      "service",
      "generosity",
      "patronage",
      "contracts",
      "stability",
      "friendship",
      "duty",
    ],
  },

  // ===========================================================================
  // 13. HASTA — 10°00′ – 23°20′ Virgo
  // ===========================================================================
  {
    id: 13,
    name: "Hasta",
    translation: "The Hand",
    degrees: { start: 160, end: 173.333 },
    rulingPlanet: "Moon",
    symbol: "Open hand or fist",
    deity: "Savitar",
    gana: "deva",
    nadi: "vata",
    motivation: "artha",
    keywords: [
      "skill",
      "craftsmanship",
      "dexterity",
      "precision",
      "healing",
      "cleverness",
      "adaptability",
      "manual",
      "cleansing",
    ],
  },

  // ===========================================================================
  // 14. CHITRA — 23°20′ Virgo – 6°40′ Libra
  // ===========================================================================
  {
    id: 14,
    name: "Chitra",
    translation: "The Brilliant",
    degrees: { start: 173.333, end: 186.667 },
    rulingPlanet: "Mars",
    symbol: "Shining jewel or pearl",
    deity: "Tvashtar / Vishvakarma",
    gana: "rakshasa",
    nadi: "pitta",
    motivation: "kama",
    keywords: [
      "brilliance",
      "architecture",
      "design",
      "beauty",
      "charisma",
      "illusion",
      "craft",
      "innovation",
      "radiance",
    ],
  },

  // ===========================================================================
  // 15. SWATI — 6°40′ – 20°00′ Libra
  // ===========================================================================
  {
    id: 15,
    name: "Swati",
    translation: "The Independent One",
    degrees: { start: 186.667, end: 200 },
    rulingPlanet: "Rahu",
    symbol: "Young sprout swaying in wind / coral",
    deity: "Vayu",
    gana: "deva",
    nadi: "kapha",
    motivation: "artha",
    keywords: [
      "independence",
      "flexibility",
      "movement",
      "freedom",
      "diplomacy",
      "dispersal",
      "adaptation",
      "commerce",
      "learning",
    ],
  },

  // ===========================================================================
  // 16. VISHAKHA — 20°00′ Libra – 3°20′ Scorpio
  // ===========================================================================
  {
    id: 16,
    name: "Vishakha",
    translation: "The Forked Branch",
    degrees: { start: 200, end: 213.333 },
    rulingPlanet: "Jupiter",
    symbol: "Triumphal arch / potter's wheel",
    deity: "Indra / Agni",
    gana: "rakshasa",
    nadi: "kapha",
    motivation: "dharma",
    keywords: [
      "duality",
      "ambition",
      "achievement",
      "focus",
      "competition",
      "determination",
      "victory",
      "branching",
      "purpose",
    ],
  },

  // ===========================================================================
  // 17. ANURADHA — 3°20′ – 16°40′ Scorpio
  // ===========================================================================
  {
    id: 17,
    name: "Anuradha",
    translation: "The Follower of Radha",
    degrees: { start: 213.333, end: 226.667 },
    rulingPlanet: "Saturn",
    symbol: "Lotus flower / staff",
    deity: "Mitra",
    gana: "deva",
    nadi: "pitta",
    motivation: "dharma",
    keywords: [
      "devotion",
      "friendship",
      "cooperation",
      "endurance",
      "secrecy",
      "diplomacy",
      "loyalty",
      "balance",
      "spiritual-seeking",
    ],
  },

  // ===========================================================================
  // 18. JYESHTHA — 16°40′ – 30°00′ Scorpio
  // ===========================================================================
  {
    id: 18,
    name: "Jyeshtha",
    translation: "The Eldest",
    degrees: { start: 226.667, end: 240 },
    rulingPlanet: "Mercury",
    symbol: "Earring or circular amulet",
    deity: "Indra",
    gana: "rakshasa",
    nadi: "vata",
    motivation: "artha",
    keywords: [
      "seniority",
      "protection",
      "power",
      "authority",
      "responsibility",
      "wealth",
      "struggle",
      "courage",
      "eminence",
    ],
  },

  // ===========================================================================
  // 19. MULA — 0°00′ – 13°20′ Sagittarius
  // ===========================================================================
  {
    id: 19,
    name: "Mula",
    translation: "The Root",
    degrees: { start: 240, end: 253.333 },
    rulingPlanet: "Ketu",
    symbol: "Bundle of roots tied together",
    deity: "Nirriti",
    gana: "rakshasa",
    nadi: "vata",
    motivation: "dharma",
    keywords: [
      "root",
      "destruction",
      "investigation",
      "depth",
      "uprooting",
      "truth-seeking",
      "intensity",
      "liberation",
      "foundation",
    ],
  },

  // ===========================================================================
  // 20. PURVA ASHADHA — 13°20′ – 26°40′ Sagittarius
  // ===========================================================================
  {
    id: 20,
    name: "Purva Ashadha",
    translation: "The First Unconquered",
    degrees: { start: 253.333, end: 266.667 },
    rulingPlanet: "Venus",
    symbol: "Fan / winnowing basket / elephant tusk",
    deity: "Apas (waters)",
    gana: "manushya",
    nadi: "pitta",
    motivation: "artha",
    keywords: [
      "invincibility",
      "purification",
      "conviction",
      "optimism",
      "influence",
      "renewal",
      "passion",
      "declaration",
      "expansion",
    ],
  },

  // ===========================================================================
  // 21. UTTARA ASHADHA — 26°40′ Sag – 10°00′ Capricorn
  // ===========================================================================
  {
    id: 21,
    name: "Uttara Ashadha",
    translation: "The Latter Unconquered",
    degrees: { start: 266.667, end: 280 },
    rulingPlanet: "Sun",
    symbol: "Elephant tusk / planks of a bed",
    deity: "Vishvadevas",
    gana: "manushya",
    nadi: "kapha",
    motivation: "dharma",
    keywords: [
      "victory",
      "persistence",
      "integrity",
      "leadership",
      "righteousness",
      "completion",
      "endurance",
      "universality",
      "final-triumph",
    ],
  },

  // ===========================================================================
  // 22. SHRAVANA — 10°00′ – 23°20′ Capricorn
  // ===========================================================================
  {
    id: 22,
    name: "Shravana",
    translation: "The Listener",
    degrees: { start: 280, end: 293.333 },
    rulingPlanet: "Moon",
    symbol: "Three footprints / ear",
    deity: "Vishnu",
    gana: "deva",
    nadi: "kapha",
    motivation: "artha",
    keywords: [
      "listening",
      "learning",
      "wisdom",
      "connection",
      "receptivity",
      "travel",
      "counsel",
      "perception",
      "devotion",
    ],
  },

  // ===========================================================================
  // 23. DHANISHTA — 23°20′ Capricorn – 6°40′ Aquarius
  // ===========================================================================
  {
    id: 23,
    name: "Dhanishta",
    translation: "The Wealthiest",
    degrees: { start: 293.333, end: 306.667 },
    rulingPlanet: "Mars",
    symbol: "Drum (damaru) or flute",
    deity: "Vasus",
    gana: "rakshasa",
    nadi: "pitta",
    motivation: "dharma",
    keywords: [
      "rhythm",
      "prosperity",
      "celebration",
      "harmony",
      "music",
      "abundance",
      "fame",
      "generosity",
      "synchrony",
    ],
  },

  // ===========================================================================
  // 24. SHATABHISHA — 6°40′ – 20°00′ Aquarius
  // ===========================================================================
  {
    id: 24,
    name: "Shatabhisha",
    translation: "The Hundred Physicians",
    degrees: { start: 306.667, end: 320 },
    rulingPlanet: "Rahu",
    symbol: "Empty circle / hundred stars",
    deity: "Varuna",
    gana: "rakshasa",
    nadi: "vata",
    motivation: "dharma",
    keywords: [
      "healing",
      "mysticism",
      "concealment",
      "research",
      "solitude",
      "universal-consciousness",
      "medicine",
      "secrecy",
      "visionary",
    ],
  },

  // ===========================================================================
  // 25. PURVA BHADRAPADA — 20°00′ Aquarius – 3°20′ Pisces
  // ===========================================================================
  {
    id: 25,
    name: "Purva Bhadrapada",
    translation: "The First Blessed Foot",
    degrees: { start: 320, end: 333.333 },
    rulingPlanet: "Jupiter",
    symbol: "Front of a funeral cot / sword / two-faced man",
    deity: "Aja Ekapada",
    gana: "manushya",
    nadi: "vata",
    motivation: "artha",
    keywords: [
      "transformation",
      "sacrifice",
      "vision",
      "intensity",
      "spiritual-growth",
      "detachment",
      "fire-ritual",
      "dualism",
      "asceticism",
    ],
  },

  // ===========================================================================
  // 26. UTTARA BHADRAPADA — 3°20′ – 16°40′ Pisces
  // ===========================================================================
  {
    id: 26,
    name: "Uttara Bhadrapada",
    translation: "The Latter Blessed Foot",
    degrees: { start: 333.333, end: 346.667 },
    rulingPlanet: "Saturn",
    symbol: "Rear of a funeral cot / twins / snake in water",
    deity: "Ahir Budhnya",
    gana: "manushya",
    nadi: "pitta",
    motivation: "kama",
    keywords: [
      "depth",
      "stability",
      "compassion",
      "wisdom",
      "patience",
      "introspection",
      "renunciation",
      "grounding",
      "inner-peace",
    ],
  },

  // ===========================================================================
  // 27. REVATI — 16°40′ – 30°00′ Pisces
  // ===========================================================================
  {
    id: 27,
    name: "Revati",
    translation: "The Wealthy",
    degrees: { start: 346.667, end: 360 },
    rulingPlanet: "Mercury",
    symbol: "Fish / drum for keeping time",
    deity: "Pushan",
    gana: "deva",
    nadi: "kapha",
    motivation: "moksha",
    keywords: [
      "nourishment",
      "completion",
      "guidance",
      "compassion",
      "travel",
      "protection",
      "dreams",
      "prosperity",
      "transcendence",
    ],
  },
];

// -----------------------------------------------------------------------------
// Derived lookup helpers
// -----------------------------------------------------------------------------

/**
 * Find the Nakshatra containing a given absolute sidereal degree.
 * Returns undefined for out-of-range values.
 */
export function findNakshatraByDegree(degree: number): Nakshatra | undefined {
  const normalized = ((degree % 360) + 360) % 360;
  return NAKSHATRAS.find(
    (n) => normalized >= n.degrees.start && normalized < n.degrees.end,
  );
}

/**
 * Lookup a Nakshatra by its ordinal id (1–27).
 */
export function findNakshatraById(id: number): Nakshatra | undefined {
  return NAKSHATRAS.find((n) => n.id === id);
}

/**
 * Lookup a Nakshatra by its Sanskrit name (case-insensitive).
 */
export function findNakshatraByName(name: string): Nakshatra | undefined {
  const lower = name.toLowerCase();
  return NAKSHATRAS.find((n) => n.name.toLowerCase() === lower);
}

/**
 * Group Nakshatras by their ruling planet.
 */
export function groupByRulingPlanet(): Map<Nakshatra["rulingPlanet"], Nakshatra[]> {
  const map = new Map<Nakshatra["rulingPlanet"], Nakshatra[]>();
  for (const n of NAKSHATRAS) {
    const list = map.get(n.rulingPlanet);
    if (list) {
      list.push(n);
    } else {
      map.set(n.rulingPlanet, [n]);
    }
  }
  return map;
}
