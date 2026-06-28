// =============================================================================
// Elder Futhark rune data — 24 runes across 3 aetts
// =============================================================================

// -----------------------------------------------------------------------------
// Rune type definitions
// -----------------------------------------------------------------------------

/** The three familial groupings (aetts) of the Elder Futhark. */
export type RuneAett = "freyrs" | "heimdalls" | "tyrs";

/** A single Elder Futhark rune with full divinatory meanings. */
export interface RuneData {
  /** Stable machine-readable identifier (e.g. "fehu"). */
  id: string;
  /** Traditional rune name. */
  name: string;
  /** The rune character itself. */
  letter: string;
  /** Which aett (row of 8) the rune belongs to. */
  aett: RuneAett;
  /** Upright interpretation meanings. */
  upright: string[];
  /** Reversed interpretation meanings (empty array if the rune is non-reversible). */
  reversed: string[];
  /** Essential keywords spanning upright and reversed meanings. */
  keywords: string[];
}

// -----------------------------------------------------------------------------
// Master data array — all 24 Elder Futhark runes
// -----------------------------------------------------------------------------

export const ELDER_FUTHARK_RUNES: readonly RuneData[] = [
  // ===========================================================================
  // FIRST AETT — Freyr's Aett (ᚠ–ᚹ): creation, fertility, earthly matters
  // ===========================================================================

  {
    id: "fehu",
    name: "Fehu",
    letter: "ᚠ",
    aett: "freyrs",
    upright: [
      "Wealth and material abundance flowing toward you",
      "New beginnings fueled by earned resources",
      "Social status grounded in tangible accomplishment",
      "Generosity — giving freely without depleting yourself",
      "Primal creative fire ready to manifest",
    ],
    reversed: [
      "Financial loss or resources slipping through your fingers",
      "Greed, hoarding, or over-attachment to possessions",
      "Burnout from chasing status rather than fulfillment",
      "A project draining more than it returns",
    ],
    keywords: ["wealth", "cattle", "abundance", "fire", "prosperity", "flow"],
  },

  {
    id: "uruz",
    name: "Uruz",
    letter: "ᚢ",
    aett: "freyrs",
    upright: [
      "Raw physical strength and untamed vitality",
      "Courage to face the wild unknown within yourself",
      "Sudden transformation through primal force",
      "Health recovery and bodily resilience",
      "Willpower forged through challenge",
    ],
    reversed: [
      "Physical exhaustion or illness sapping your strength",
      "Blocked creative energy — feeling stuck or impotent",
      "Aggression misdirected against yourself or others",
      "Fear of your own power, shrinking from growth",
    ],
    keywords: ["strength", "aurochs", "vitality", "courage", "transformation", "primal"],
  },

  {
    id: "thurisaz",
    name: "Thurisaz",
    letter: "ᚦ",
    aett: "freyrs",
    upright: [
      "A protective thorn guarding what is sacred",
      "Controlled destructive force clearing the way forward",
      "Facing an uncomfortable truth that sets you free",
      "The giant's hammer — breaking down false structures",
    ],
    reversed: [
      "Betrayal from someone you trusted blindly",
      "Self-sabotage through unchecked anger or resentment",
      "A warning ignored — the storm you refused to see",
      "Powerlessness in the face of overwhelming opposition",
    ],
    keywords: ["thorn", "giant", "defense", "conflict", "reaction", "boundary"],
  },

  {
    id: "ansuz",
    name: "Ansuz",
    letter: "ᚨ",
    aett: "freyrs",
    upright: [
      "Divine inspiration and prophetic insight arriving",
      "Clear communication that bridges misunderstanding",
      "Wisdom received from an elder, mentor, or the divine",
      "The breath of Odin — words carrying transformative power",
    ],
    reversed: [
      "Deception through clever words or half-truths",
      "Miscommunication causing unnecessary conflict",
      "Arrogance in assuming you already know the answer",
      "A message lost or deliberately withheld",
    ],
    keywords: ["odin", "mouth", "wisdom", "communication", "inspiration", "divine"],
  },

  {
    id: "raidho",
    name: "Raidho",
    letter: "ᚱ",
    aett: "freyrs",
    upright: [
      "A journey unfolding in right rhythm and season",
      "Order restored — the chaotic becoming coherent",
      "Spiritual pilgrimage toward your true path",
      "A ritual or routine grounding you in purpose",
    ],
    reversed: [
      "Travel delayed or a journey going badly off course",
      "Rigidity — rules followed at the expense of the soul",
      "Feeling stuck in a life that moves without meaning",
      "Injustice in a system you trusted would be fair",
    ],
    keywords: ["ride", "journey", "rhythm", "order", "movement", "progress"],
  },

  {
    id: "kenaz",
    name: "Kenaz",
    letter: "ᚲ",
    aett: "freyrs",
    upright: [
      "The torch of knowledge illuminating hidden truth",
      "Creative fire igniting a work of passion",
      "Sexual energy channeled into creation",
      "Skill mastery through disciplined practice",
    ],
    reversed: [
      "A creative block — the fire has gone dark",
      "An illusion you are clinging to despite the evidence",
      "Knowledge used to harm rather than illuminate",
      "Physical illness warning you to slow down and rest",
    ],
    keywords: ["torch", "knowledge", "creativity", "illumination", "skill", "fire"],
  },

  {
    id: "gebo",
    name: "Gebo",
    letter: "ᚷ",
    aett: "freyrs",
    upright: [
      "A sacred exchange — giving and receiving in balance",
      "Partnership entered with mutual honor and trust",
      "Generosity that creates a bond of gratitude",
      "The marriage of opposites creating a greater whole",
    ],
    reversed: [],
    keywords: ["gift", "exchange", "partnership", "balance", "generosity", "union"],
  },

  {
    id: "wunjo",
    name: "Wunjo",
    letter: "ᚹ",
    aett: "freyrs",
    upright: [
      "Deep joy arising from harmony with your circumstances",
      "A victory celebrated alongside those who helped you win",
      "Belonging — finding your people and your place",
      "Contentment that does not depend on external conditions",
    ],
    reversed: [
      "Sorrow that feels bottomless and isolating",
      "Alienation from a community you once called home",
      "A hollow victory that cost more than it was worth",
      "Delaying happiness until some future milestone",
    ],
    keywords: ["joy", "harmony", "belonging", "celebration", "fulfillment", "peace"],
  },

  // ===========================================================================
  // SECOND AETT — Heimdall's Aett (ᚺ–ᛊ): adversity, fate, natural forces
  // ===========================================================================

  {
    id: "hagalaz",
    name: "Hagalaz",
    letter: "ᚺ",
    aett: "heimdalls",
    upright: [
      "Sudden disruption that clears away what was already crumbling",
      "A crisis revealing who and what truly matters",
      "The hailstorm that forces you to build stronger shelter",
      "Uncontrollable external change — surrender and adapt",
    ],
    reversed: [],
    keywords: ["hail", "disruption", "crisis", "cleansing", "transformation", "nature"],
  },

  {
    id: "nauthiz",
    name: "Nauthiz",
    letter: "ᚾ",
    aett: "heimdalls",
    upright: [
      "Necessity teaching you what you actually need vs. want",
      "Constraint that sharpens creativity and resourcefulness",
      "Patience forged in the fire of deprivation",
      "The friction that polishes you into who you must become",
    ],
    reversed: [
      "Resistance to necessary constraint — fighting what will free you",
      "Bitterness over circumstances you refuse to accept",
      "Self-imposed limitation disguised as external oppression",
      "A short-term escape that deepens the long-term trap",
    ],
    keywords: ["need", "constraint", "patience", "endurance", "resistance", "growth"],
  },

  {
    id: "isa",
    name: "Isa",
    letter: "ᛁ",
    aett: "heimdalls",
    upright: [
      "A necessary freeze — stillness before the thaw",
      "Clarity found in the silence of suspended action",
      "Emotional detachment protecting your inner peace",
      "A challenge frozen in place, unable to harm you",
    ],
    reversed: [],
    keywords: ["ice", "stillness", "pause", "clarity", "preservation", "standstill"],
  },

  {
    id: "jera",
    name: "Jera",
    letter: "ᛃ",
    aett: "heimdalls",
    upright: [
      "The harvest arriving after a full cycle of patient work",
      "Right timing — the season has turned in your favor",
      "Reaping exactly what you sowed, for better or worse",
      "Cyclical renewal reminding you nothing is permanent",
    ],
    reversed: [],
    keywords: ["year", "harvest", "cycle", "reward", "patience", "fruition"],
  },

  {
    id: "eihwaz",
    name: "Eihwaz",
    letter: "ᛇ",
    aett: "heimdalls",
    upright: [
      "The yew tree bridging life and death — an initiation",
      "Endurance that outlasts every storm",
      "Trusting the invisible roots connecting you to the cosmos",
      "A spiritual death necessary for rebirth",
    ],
    reversed: [],
    keywords: ["yew", "endurance", "death-rebirth", "initiation", "bridge", "world-tree"],
  },

  {
    id: "perthro",
    name: "Perthro",
    letter: "ᛈ",
    aett: "heimdalls",
    upright: [
      "A mystery unfolding — something unknown is coming to light",
      "The dice cup shaking — take the gamble, trust the odds",
      "Feminine intuition revealing what logic cannot grasp",
      "A secret or hidden talent emerging when you least expect it",
    ],
    reversed: [
      "A secret revealed that you wished had stayed buried",
      "Addiction to the thrill of chance — gambling with your future",
      "Stagnation from refusing to engage with the unknown",
      "An unpleasant surprise exposing your blind spots",
    ],
    keywords: ["mystery", "chance", "fate", "intuition", "unknown", "destiny"],
  },

  {
    id: "algiz",
    name: "Algiz",
    letter: "ᛉ",
    aett: "heimdalls",
    upright: [
      "Divine protection surrounding you like an elk's antlers",
      "A guardian appearing at exactly the right moment",
      "Awakening to your spiritual purpose and connection",
      "Courage to stand your ground against overwhelming odds",
    ],
    reversed: [
      "A warning — your defenses have been breached",
      "Vulnerability you have been hiding from yourself",
      "A guardian spirit withdrawing — you must stand alone now",
      "Neglecting self-care until your protection collapses",
    ],
    keywords: ["elk", "protection", "guardian", "awakening", "sanctuary", "courage"],
  },

  {
    id: "sowilo",
    name: "Sowilo",
    letter: "ᛊ",
    aett: "heimdalls",
    upright: [
      "The sun shining after a long darkness — victory assured",
      "Wholeness and vitality radiating from your core",
      "Clarity burning away every shadow of doubt",
      "Success achieved through sustained effort and will",
    ],
    reversed: [],
    keywords: ["sun", "victory", "wholeness", "clarity", "success", "light"],
  },

  // ===========================================================================
  // THIRD AETT — Tyr's Aett (ᛏ–ᛟ): humanity, society, legacy
  // ===========================================================================

  {
    id: "tiwaz",
    name: "Tiwaz",
    letter: "ᛏ",
    aett: "tyrs",
    upright: [
      "Justice achieved through personal sacrifice for the greater good",
      "Honor maintained when no one is watching",
      "Victory earned by strategy and discipline, not luck",
      "The warrior's oath — a commitment you will not break",
    ],
    reversed: [
      "An injustice you must confront or it will fester",
      "Cowardice disguised as pragmatism or patience",
      "A leader who has betrayed the trust placed in them",
      "Victory slipping away because you refused to prepare",
    ],
    keywords: ["tyr", "justice", "sacrifice", "honor", "victory", "discipline"],
  },

  {
    id: "berkano",
    name: "Berkano",
    letter: "ᛒ",
    aett: "tyrs",
    upright: [
      "New life — birth, growth, or a creative project beginning",
      "Feminine nurturing energy healing old wounds",
      "Family bonds strengthening in a season of renewal",
      "Fertility in every sense: body, mind, and spirit",
    ],
    reversed: [
      "Creative stagnation — a project refusing to take root",
      "Family conflict tearing at your foundations",
      "Neglecting your own needs while caring for everyone else",
      "A fertility or health concern requiring attention",
    ],
    keywords: ["birch", "birth", "growth", "nurturing", "fertility", "renewal"],
  },

  {
    id: "ehwaz",
    name: "Ehwaz",
    letter: "ᛖ",
    aett: "tyrs",
    upright: [
      "A trusted partnership moving forward in steady rhythm",
      "Progress through cooperation rather than competition",
      "Loyalty between two beings who have chosen each other",
      "Physical travel bringing you closer to your destination",
    ],
    reversed: [
      "A partnership strained — one side pulling more weight",
      "Betrayal of trust by someone you considered reliable",
      "Sudden change disrupting your forward momentum",
      "Feeling trapped in a relationship that has stopped growing",
    ],
    keywords: ["horse", "partnership", "movement", "trust", "progress", "loyalty"],
  },

  {
    id: "mannaz",
    name: "Mannaz",
    letter: "ᛗ",
    aett: "tyrs",
    upright: [
      "Self-knowledge — seeing yourself with honest clarity",
      "Humanity's shared nature reminding you we are all connected",
      "Collaboration that elevates everyone involved",
      "Intelligence applied with compassion and foresight",
    ],
    reversed: [
      "Self-deception — the story you tell yourself is false",
      "Isolation from the human connections you desperately need",
      "Arrogance blinding you to the wisdom of others",
      "Manipulation of social structures for selfish gain",
    ],
    keywords: ["humanity", "self", "community", "intellect", "connection", "identity"],
  },

  {
    id: "laguz",
    name: "Laguz",
    letter: "ᛚ",
    aett: "tyrs",
    upright: [
      "Flowing with the current of life rather than fighting it",
      "Deep intuition surfacing from the unconscious mind",
      "Emotional cleansing — tears that wash the soul clean",
      "Psychic or creative energy flowing unbounded",
    ],
    reversed: [
      "Drowning in emotions you have refused to face",
      "A delusion fed by wishful thinking and fear",
      "Creative energy leaking away without direction",
      "Depression pulling you under — reach out for help",
    ],
    keywords: ["water", "flow", "intuition", "emotion", "unconscious", "cleansing"],
  },

  {
    id: "ingwaz",
    name: "Ingwaz",
    letter: "ᛜ",
    aett: "tyrs",
    upright: [
      "A gestation period — the seed is growing in darkness",
      "Internal transformation preparing you for external action",
      "Completion of a cycle — you are ready to emerge",
      "Fertile potential stored as pure energy, awaiting release",
    ],
    reversed: [],
    keywords: ["ing", "fertility", "gestation", "potential", "completion", "seed"],
  },

  {
    id: "dagaz",
    name: "Dagaz",
    letter: "ᛞ",
    aett: "tyrs",
    upright: [
      "Breakthrough — the dawn after a long night of uncertainty",
      "A paradigm shift transforming how you see everything",
      "The balance point between darkness and light",
      "Awakening to a truth that was always there, hidden in plain sight",
    ],
    reversed: [],
    keywords: ["day", "dawn", "breakthrough", "awakening", "transformation", "clarity"],
  },

  {
    id: "othala",
    name: "Othala",
    letter: "ᛟ",
    aett: "tyrs",
    upright: [
      "Ancestral inheritance — wisdom passed through generations",
      "Homecoming to a place or state of belonging you have earned",
      "The legacy you are building for those who follow",
      "Sacred ground — what cannot be bought or sold",
    ],
    reversed: [
      "Exile from home, community, or your own sense of self",
      "Inherited trauma repeating a pattern you must break",
      "Attachment to the past preventing necessary evolution",
      "Property or legacy disputed, causing lasting division",
    ],
    keywords: ["heritage", "home", "ancestry", "legacy", "belonging", "inheritance"],
  },
];

// -----------------------------------------------------------------------------
// Derived lookup maps — generated once, used everywhere
// -----------------------------------------------------------------------------

/** O(1) lookup of a rune by its id. */
export const RUNE_BY_ID: ReadonlyMap<string, RuneData> = new Map(
  ELDER_FUTHARK_RUNES.map((r) => [r.id, r]),
);

/** Run aett groupings for UI rendering. */
export const RUNES_BY_AETT: ReadonlyMap<RuneAett, readonly RuneData[]> = new Map(
  (["freyrs", "heimdalls", "tyrs"] as const).map((aett) => [
    aett,
    ELDER_FUTHARK_RUNES.filter((r) => r.aett === aett),
  ]),
);

/** Human-readable aett labels (for UI). */
export const AETT_LABELS: Readonly<Record<RuneAett, string>> = {
  freyrs: "Freyr's Aett — Creation & Fertility",
  heimdalls: "Heimdall's Aett — Adversity & Fate",
  tyrs: "Tyr's Aett — Humanity & Legacy",
};

/** Non-reversible rune ids (empty reversed array). */
export const NON_REVERSIBLE_IDS: ReadonlySet<string> = new Set(
  ELDER_FUTHARK_RUNES.filter((r) => r.reversed.length === 0).map((r) => r.id),
);
