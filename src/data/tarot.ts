// ---------------------------------------------------------------------------
// Tarot Card Data — 78 cards (22 Major + 56 Minor Arcana)
// Each card is structured to support visualization rendering and AI-driven
// interpretation in a divination platform.
// ---------------------------------------------------------------------------

/** The broader category a Tarot card belongs to. */
export type ArcanaType = "major" | "wands" | "cups" | "swords" | "pentacles";

/** Classical element associated with a card (or suit). */
export type ElementType = "spirit" | "fire" | "water" | "air" | "earth";

/** Single Tarot card definition. */
export interface TarotCard {
  /** Unique identifier (e.g. "major-0", "wands-ace") */
  id: string;
  /** Display name in English */
  name: string;
  /** Arcana category */
  arcana: ArcanaType;
  /**
   * Numeric position within the arcana.
   * Major: 0–21  (Fool through World)
   * Minor: 1–14  (Ace=1 … King=14)
   */
  number: number;
  /** 3–5 keywords when the card appears upright */
  uprightKeywords: string[];
  /** 3–5 keywords when the card appears reversed */
  reversedKeywords: string[];
  /** 2–3 sentence description of the card's core meaning */
  description: string;
  /** Classical element */
  element: ElementType;
}

// =========================================================================
// Major Arcana (22 cards)
// =========================================================================

const majorArcana: TarotCard[] = [
  {
    id: "major-0",
    name: "The Fool",
    arcana: "major",
    number: 0,
    uprightKeywords: ["new beginnings", "innocence", "spontaneity", "free spirit", "leap of faith"],
    reversedKeywords: ["recklessness", "foolishness", "holding back", "naivety", "risk-aversion"],
    description:
      "The Fool steps forward with blissful trust, unaware of the cliff ahead. It represents infinite possibility and the courage to begin a journey without knowing the destination.",
    element: "spirit",
  },
  {
    id: "major-1",
    name: "The Magician",
    arcana: "major",
    number: 1,
    uprightKeywords: ["willpower", "manifestation", "resourcefulness", "skill", "concentration"],
    reversedKeywords: ["manipulation", "unused talent", "trickery", "scattered energy", "illusion"],
    description:
      "The Magician channels divine energy through focused will, turning ideas into reality. All four suits lie before him — symbolizing mastery over all elements and the tools needed to succeed.",
    element: "spirit",
  },
  {
    id: "major-2",
    name: "The High Priestess",
    arcana: "major",
    number: 2,
    uprightKeywords: ["intuition", "mystery", "subconscious", "inner voice", "divine feminine"],
    reversedKeywords: ["secrets revealed", "disconnection", "silence", "ignored intuition", "superficiality"],
    description:
      "Seated between two pillars, she guards the veil between conscious and unconscious realms. She calls you to trust your inner knowing over external noise.",
    element: "spirit",
  },
  {
    id: "major-3",
    name: "The Empress",
    arcana: "major",
    number: 3,
    uprightKeywords: ["abundance", "nurturing", "fertility", "nature", "sensuality"],
    reversedKeywords: ["creative block", "neglect", "smothering", "dependence", "scarcity"],
    description:
      "The Empress embodies the lush, creative force of Mother Nature herself. She signals a time of growth, comfort, and the birth of new projects or relationships.",
    element: "earth",
  },
  {
    id: "major-4",
    name: "The Emperor",
    arcana: "major",
    number: 4,
    uprightKeywords: ["authority", "structure", "stability", "leadership", "discipline"],
    reversedKeywords: ["tyranny", "rigidity", "abuse of power", "chaos", "rebellion"],
    description:
      "The Emperor sits firmly on his stone throne, representing order carved from chaos. He brings the discipline and structure required to build lasting empires.",
    element: "fire",
  },
  {
    id: "major-5",
    name: "The Hierophant",
    arcana: "major",
    number: 5,
    uprightKeywords: ["tradition", "wisdom", "spiritual guidance", "conformity", "education"],
    reversedKeywords: ["rebellion", "unorthodoxy", "dogma", "restriction", "challenge tradition"],
    description:
      "The Hierophant bridges the earthly and the divine through established rituals and teachings. He represents institutional knowledge, mentorship, and the value of time-tested wisdom.",
    element: "earth",
  },
  {
    id: "major-6",
    name: "The Lovers",
    arcana: "major",
    number: 6,
    uprightKeywords: ["love", "harmony", "choices", "alignment", "partnership"],
    reversedKeywords: ["disharmony", "misalignment", "imbalance", "broken trust", "indecision"],
    description:
      "The Lovers signify a profound choice driven by the heart — not just romantic union, but any decision that aligns your actions with your deepest values.",
    element: "air",
  },
  {
    id: "major-7",
    name: "The Chariot",
    arcana: "major",
    number: 7,
    uprightKeywords: ["determination", "victory", "willpower", "direction", "control"],
    reversedKeywords: ["lack of direction", "aggression", "defeat", "scattered focus", "surrender"],
    description:
      "The Chariot races forward, driven by sheer will and determination. It represents triumph through discipline and the ability to harness opposing forces toward a single goal.",
    element: "water",
  },
  {
    id: "major-8",
    name: "Strength",
    arcana: "major",
    number: 8,
    uprightKeywords: ["courage", "compassion", "inner strength", "patience", "persuasion"],
    reversedKeywords: ["self-doubt", "weakness", "insecurity", "brute force", "impatience"],
    description:
      "A woman gently closes a lion's mouth — not through physical power but through quiet confidence. Strength reminds us that true courage is rooted in compassion, not force.",
    element: "fire",
  },
  {
    id: "major-9",
    name: "The Hermit",
    arcana: "major",
    number: 9,
    uprightKeywords: ["introspection", "solitude", "guidance", "soul-searching", "wisdom"],
    reversedKeywords: ["isolation", "loneliness", "withdrawal", "lost", "avoidance"],
    description:
      "The Hermit carries a lantern into the darkness, lighting the path inward. It calls for a period of quiet reflection to discover truths that only solitude can reveal.",
    element: "earth",
  },
  {
    id: "major-10",
    name: "Wheel of Fortune",
    arcana: "major",
    number: 10,
    uprightKeywords: ["change", "cycles", "destiny", "turning point", "luck"],
    reversedKeywords: ["bad luck", "resistance to change", "setbacks", "stagnation", "external forces"],
    description:
      "The Wheel turns endlessly, bringing cycles of fortune and misfortune. It reminds us that nothing is permanent — embrace the rhythm of change and trust the turning of fate.",
    element: "spirit",
  },
  {
    id: "major-11",
    name: "Justice",
    arcana: "major",
    number: 11,
    uprightKeywords: ["fairness", "truth", "accountability", "cause and effect", "clarity"],
    reversedKeywords: ["injustice", "dishonesty", "bias", "unaccountability", "corruption"],
    description:
      "Justice holds the scales and sword with unblinking clarity, weighing every action against universal law. It signals a time of honest reckoning and karmic balance.",
    element: "air",
  },
  {
    id: "major-12",
    name: "The Hanged Man",
    arcana: "major",
    number: 12,
    uprightKeywords: ["surrender", "new perspective", "pause", "sacrifice", "enlightenment"],
    reversedKeywords: ["stalling", "refusal", "martyrdom", "indecision", "delay"],
    description:
      "Suspended upside-down, the Hanged Man sees the world from a radically different angle. He asks you to let go of control and find wisdom in waiting and surrender.",
    element: "water",
  },
  {
    id: "major-13",
    name: "Death",
    arcana: "major",
    number: 13,
    uprightKeywords: ["transformation", "endings", "rebirth", "release", "metamorphosis"],
    reversedKeywords: ["resistance to change", "stagnation", "fear of letting go", "decay", "holding on"],
    description:
      "Death rarely signals physical demise — it heralds profound transformation, the closing of one chapter so another may begin. Let the old self die to make room for the new.",
    element: "water",
  },
  {
    id: "major-14",
    name: "Temperance",
    arcana: "major",
    number: 14,
    uprightKeywords: ["balance", "moderation", "patience", "harmony", "healing"],
    reversedKeywords: ["excess", "imbalance", "extremes", "lack of harmony", "overindulgence"],
    description:
      "Temperance pours water between two cups — a steady, alchemical blending of opposites. It calls for moderation, patience, and the middle path in all things.",
    element: "fire",
  },
  {
    id: "major-15",
    name: "The Devil",
    arcana: "major",
    number: 15,
    uprightKeywords: ["bondage", "materialism", "shadow self", "addiction", "temptation"],
    reversedKeywords: ["liberation", "breaking free", "reclaiming power", "detachment", "awakening"],
    description:
      "The Devil exposes the chains we forge for ourselves — unhealthy attachments, addictions, and fears. Its gift is the recognition that the chains can be removed at any time.",
    element: "earth",
  },
  {
    id: "major-16",
    name: "The Tower",
    arcana: "major",
    number: 16,
    uprightKeywords: ["sudden upheaval", "revelation", "destruction", "awakening", "chaos"],
    reversedKeywords: ["averting disaster", "fear of change", "delayed collapse", "denial", "narrow escape"],
    description:
      "Lightning strikes the Tower, shattering false structures built on shaky foundations. Though devastating, this destruction clears the ground for something more authentic to rise.",
    element: "fire",
  },
  {
    id: "major-17",
    name: "The Star",
    arcana: "major",
    number: 17,
    uprightKeywords: ["hope", "renewal", "inspiration", "serenity", "faith"],
    reversedKeywords: ["despair", "disconnection", "hopelessness", "lack of faith", "discouragement"],
    description:
      "After the Tower's destruction, the Star appears as a beacon of calm and healing. It pours soothing water onto the earth, promising that hope and inspiration endure.",
    element: "air",
  },
  {
    id: "major-18",
    name: "The Moon",
    arcana: "major",
    number: 18,
    uprightKeywords: ["illusion", "intuition", "subconscious", "fear", "mystery"],
    reversedKeywords: ["clarity", "repressed fears", "unveiling truth", "confusion lifting", "deception revealed"],
    description:
      "The Moon casts its pale light on a path between two towers, where nothing is quite as it seems. It urges you to navigate by intuition when the rational mind falters.",
    element: "water",
  },
  {
    id: "major-19",
    name: "The Sun",
    arcana: "major",
    number: 19,
    uprightKeywords: ["joy", "success", "vitality", "celebration", "enlightenment"],
    reversedKeywords: ["temporary setbacks", "dimmed joy", "pessimism", "blocked success", "inner child"],
    description:
      "The Sun radiates unqualified positivity — warmth, vitality, and the simple joy of being alive. It signals a golden period of clarity, success, and exuberant self-expression.",
    element: "fire",
  },
  {
    id: "major-20",
    name: "Judgement",
    arcana: "major",
    number: 20,
    uprightKeywords: ["rebirth", "calling", "reckoning", "forgiveness", "awakening"],
    reversedKeywords: ["self-doubt", "refusal to reflect", "guilt", "missed calling", "avoiding accountability"],
    description:
      "An angel's trumpet calls the dead from their graves — a powerful metaphor for spiritual awakening and the summons to rise to a higher purpose. It is a card of profound self-evaluation.",
    element: "spirit",
  },
  {
    id: "major-21",
    name: "The World",
    arcana: "major",
    number: 21,
    uprightKeywords: ["completion", "fulfillment", "achievement", "wholeness", "integration"],
    reversedKeywords: ["incompletion", "unfinished business", "shortcuts", "delay", "lack of closure"],
    description:
      "The World dances within a wreath of victory, marking the successful conclusion of a major life cycle. All elements are in harmony — you have arrived at a moment of wholeness and accomplishment.",
    element: "earth",
  },
];

// =========================================================================
// Minor Arcana helper — build a suit of 14 cards
// =========================================================================

interface SuitConfig {
  suit: ArcanaType;
  element: ElementType;
  names: Record<number, string>;
  uprights: Record<number, string[]>;
  reverseds: Record<number, string[]>;
  descriptions: Record<number, string>;
}

function buildSuit(config: SuitConfig): TarotCard[] {
  const cards: TarotCard[] = [];
  for (let n = 1; n <= 14; n++) {
    cards.push({
      id: `${config.suit}-${n}`,
      name: config.names[n],
      arcana: config.suit,
      number: n,
      uprightKeywords: config.uprights[n],
      reversedKeywords: config.reverseds[n],
      description: config.descriptions[n],
      element: config.element,
    });
  }
  return cards;
}

// =========================================================================
// Suit of Wands (Fire — passion, creativity, action, ambition)
// =========================================================================

const wandsConfig: SuitConfig = {
  suit: "wands",
  element: "fire",
  names: {
    1: "Ace of Wands",
    2: "Two of Wands",
    3: "Three of Wands",
    4: "Four of Wands",
    5: "Five of Wands",
    6: "Six of Wands",
    7: "Seven of Wands",
    8: "Eight of Wands",
    9: "Nine of Wands",
    10: "Ten of Wands",
    11: "Page of Wands",
    12: "Knight of Wands",
    13: "Queen of Wands",
    14: "King of Wands",
  },
  uprights: {
    1: ["inspiration", "new venture", "potential", "creative spark", "initiative"],
    2: ["planning", "future vision", "decision", "exploration", "ambition"],
    3: ["expansion", "foresight", "progress", "exploration", "momentum"],
    4: ["celebration", "harmony", "homecoming", "stability", "community"],
    5: ["conflict", "competition", "tension", "disagreement", "challenge"],
    6: ["victory", "recognition", "success", "public acclaim", "triumph"],
    7: ["defensiveness", "perseverance", "courage", "standing firm", "conviction"],
    8: ["speed", "action", "momentum", "swift progress", "messages"],
    9: ["resilience", "persistence", "last stand", "endurance", "boundaries"],
    10: ["burden", "overwhelm", "responsibility", "hard work", "obligation"],
    11: ["enthusiasm", "exploration", "discovery", "free spirit", "new passion"],
    12: ["adventure", "impulsiveness", "energy", "daring", "recklessness"],
    13: ["confidence", "warmth", "determination", "charisma", "independence"],
    14: ["leadership", "vision", "entrepreneurship", "honor", "inspiration"],
  },
  reverseds: {
    1: ["delays", "lack of direction", "false starts", "apathy", "missed opportunity"],
    2: ["fear of unknown", "indecision", "poor planning", "restlessness", "trapped"],
    3: ["obstacles", "delays", "setbacks", "poor foresight", "stagnation"],
    4: ["instability", "disconnection", "breakdown", "tension at home", "disruption"],
    5: ["avoiding conflict", "inner turmoil", "cooperation avoided", "escalation", "stalemate"],
    6: ["failure", "ego", "fall from grace", "lack of recognition", "envy"],
    7: ["giving in", "overwhelmed", "surrender", "exhaustion", "compromise"],
    8: ["delays", "frustration", "blocked progress", "slowing down", "misdirection"],
    9: ["stubbornness", "paranoia", "burnout", "refusing help", "exhaustion"],
    10: ["delegation", "release", "letting go", "overcommitment", "rest"],
    11: ["setbacks", "hasty decisions", "lack of follow-through", "immaturity", "boredom"],
    12: ["impulsiveness", "recklessness", "haste", "scattered energy", "crash"],
    13: ["self-doubt", "jealousy", "insecurity", "overbearing", "manipulation"],
    14: ["tyranny", "abuse of power", "unrealistic expectations", "ruthlessness", "impulsiveness"],
  },
  descriptions: {
    1: "A hand extends a single wand bursting with new growth, symbolizing a flash of creative inspiration and the raw potential to begin a bold new endeavor.",
    2: "A figure stands between two wands, gazing out at a vast horizon. This card marks the moment between vision and action — planning and weighing the next great leap.",
    3: "A merchant watches his ships sail toward distant shores. The Three of Wands signals expansion, foresight, and the confidence that your plans are bearing fruit.",
    4: "Four wands form a canopy of celebration. This card represents joyful gatherings, milestones, and the warm stability of homecoming after a journey.",
    5: "Five figures clash their wands in a spirited melee. It represents healthy competition, debate, and the friction that sparks growth — chaos that refines, not destroys.",
    6: "A hero rides through a cheering crowd, laurels held high. The Six of Wands is the card of public victory, recognition, and the confidence that comes with earned success.",
    7: "A lone figure stands atop a hill, fending off six wands from below. It signals the need to defend your position with courage and conviction, even when outnumbered.",
    8: "Eight wands streak through the sky like arrows. This card heralds rapid movement, swift communication, and the exhilarating rush of events falling into place.",
    9: "A wounded warrior leans on a wand, standing guard before a wall of eight wands. It speaks of resilience, the final push, and the strength to endure one more round.",
    10: "A figure staggers under the weight of ten bundled wands. The Ten of Wands warns of overwhelm and the crushing burden of too many responsibilities — a call to delegate or release.",
    11: "The Page holds a wand with eager eyes, ready to explore. This court card embodies youthful enthusiasm, the spark of a new passion, and the courage to venture into the unknown.",
    12: "The Knight charges forward on a rearing steed, wand ablaze. He represents adventurous energy, bold action, and the thrill of the chase — though sometimes without a plan.",
    13: "The Queen sits confidently in a sunlit throne, wand in hand. She embodies charismatic warmth, creative determination, and the magnetic presence of a natural leader.",
    14: "The King sits regally, wand as a scepter. He is the visionary leader — bold, honorable, and driven to turn grand ideas into lasting legacies through sheer force of will.",
  },
};

// =========================================================================
// Suit of Cups (Water — emotions, relationships, intuition, love)
// =========================================================================

const cupsConfig: SuitConfig = {
  suit: "cups",
  element: "water",
  names: {
    1: "Ace of Cups",
    2: "Two of Cups",
    3: "Three of Cups",
    4: "Four of Cups",
    5: "Five of Cups",
    6: "Six of Cups",
    7: "Seven of Cups",
    8: "Eight of Cups",
    9: "Nine of Cups",
    10: "Ten of Cups",
    11: "Page of Cups",
    12: "Knight of Cups",
    13: "Queen of Cups",
    14: "King of Cups",
  },
  uprights: {
    1: ["new love", "emotional overflow", "intuition", "compassion", "spiritual abundance"],
    2: ["partnership", "unity", "mutual attraction", "connection", "commitment"],
    3: ["friendship", "celebration", "community", "joy", "gathering"],
    4: ["apathy", "contemplation", "discontent", "withdrawal", "missed opportunity"],
    5: ["grief", "loss", "disappointment", "regret", "focusing on lack"],
    6: ["nostalgia", "memories", "innocence", "reunion", "past influences"],
    7: ["fantasy", "choices", "illusion", "wishful thinking", "overwhelming options"],
    8: ["walking away", "disillusionment", "seeking truth", "leaving behind", "journey"],
    9: ["wish fulfillment", "contentment", "gratitude", "emotional satisfaction", "luxury"],
    10: ["divine love", "harmony", "family bliss", "completion", "emotional fulfillment"],
    11: ["creativity", "intuition", "inner child", "playful emotion", "new feelings"],
    12: ["romance", "charm", "imagination", "quest", "idealist"],
    13: ["empathy", "compassion", "emotional depth", "nurturing", "intuition"],
    14: ["emotional mastery", "diplomacy", "compassion", "balance", "wisdom"],
  },
  reverseds: {
    1: ["emotional emptiness", "blocked creativity", "repressed feelings", "drained", "love rejected"],
    2: ["breakup", "imbalance", "separation", "broken trust", "disharmony"],
    3: ["overindulgence", "gossip", "isolation", "shallow connections", "exclusion"],
    4: ["boredom", "seizing opportunity", "new awareness", "reawakening", "motivation"],
    5: ["acceptance", "moving on", "forgiveness", "healing", "hope"],
    6: ["living in past", "unresolved issues", "stuck memories", "loss of innocence", "stagnation"],
    7: ["clarity", "realistic choices", "focus", "decisiveness", "illusion shattered"],
    8: ["aimless wandering", "avoidance", "fear of change", "stagnation", "regret"],
    9: ["dissatisfaction", "greed", "materialism", "lack of fulfillment", "ungratefulness"],
    10: ["family conflict", "broken home", "misalignment", "disconnection", "lost dreams"],
    11: ["emotional immaturity", "creative block", "escapism", "insecure", "overwhelm"],
    12: ["moodiness", "unrealistic expectations", "letdown", "retreat", "heartbreak"],
    13: ["codependency", "martyrdom", "emotional overwhelm", "withdrawal", "neglect"],
    14: ["emotional manipulation", "repression", "coldness", "volatility", "inner turmoil"],
  },
  descriptions: {
    1: "A divine hand offers an overflowing chalice, symbolizing the birth of love, deep emotional connection, and spiritual abundance pouring into the heart.",
    2: "Two figures raise their cups in mutual toast, united above the caduceus. This card signifies deep partnership, soul-level connections, and harmonious union.",
    3: "Three women dance in a circle, cups raised in joyful celebration. It embodies friendship, creative collaboration, and the simple pleasure of shared happiness.",
    4: "A figure sits beneath a tree, ignoring a cup offered by a divine hand. The Four of Cups reflects emotional withdrawal, apathy, and the inability to see available blessings.",
    5: "A cloaked figure grieves over three spilled cups, unaware of two still standing. It represents loss and regret, but also the seed of hope that remains if one turns around.",
    6: "Two children exchange cups in a nostalgic garden. The Six of Cups carries the warmth of cherished memories, innocence, and the sweetness of reunions with the past.",
    7: "Seven cups float before a dreamer, each holding a different vision — treasure, dragon, castle, serpent. It warns of illusion, too many choices, and the allure of fantasy over reality.",
    8: "A solitary figure walks away from eight stacked cups toward barren mountains. It marks the courageous decision to leave behind emotional comfort in search of deeper meaning.",
    9: "A satisfied figure sits before an arc of nine cups, arms folded in contentment. Dubbed the 'wish card,' it signals emotional fulfillment, gratitude, and dreams coming true.",
    10: "A joyful family gazes at a rainbow of ten cups arching across the sky. It represents the ultimate in emotional completion — lasting happiness, harmony, and home.",
    11: "The Page gazes at a fish emerging from a cup, embodying playful curiosity and the first stirrings of creative or romantic feelings. A messenger of emotional openness.",
    12: "The Knight rides gracefully, cup extended like a holy grail. He is the romantic idealist — charming, imaginative, and ever in pursuit of beauty and emotional truth.",
    13: "The Queen sits by the sea, cradling an ornate cup. She represents profound empathy, intuitive wisdom, and the nurturing embrace of one who feels deeply.",
    14: "The King floats serenely on a stone throne amid turbulent waters. He has mastered the realm of emotion — calm, diplomatic, and wise beyond reaction.",
  },
};

// =========================================================================
// Suit of Swords (Air — intellect, truth, conflict, communication)
// =========================================================================

const swordsConfig: SuitConfig = {
  suit: "swords",
  element: "air",
  names: {
    1: "Ace of Swords",
    2: "Two of Swords",
    3: "Three of Swords",
    4: "Four of Swords",
    5: "Five of Swords",
    6: "Six of Swords",
    7: "Seven of Swords",
    8: "Eight of Swords",
    9: "Nine of Swords",
    10: "Ten of Swords",
    11: "Page of Swords",
    12: "Knight of Swords",
    13: "Queen of Swords",
    14: "King of Swords",
  },
  uprights: {
    1: ["clarity", "breakthrough", "truth", "decisive action", "mental sharpness"],
    2: ["stalemate", "difficult choice", "denial", "blindfolded", "impasse"],
    3: ["heartbreak", "sorrow", "betrayal", "emotional pain", "grief"],
    4: ["rest", "recovery", "contemplation", "retreat", "mental recharge"],
    5: ["conflict", "defeat", "hostility", "win at all costs", "bullying"],
    6: ["transition", "healing", "moving forward", "leaving behind", "journey"],
    7: ["deception", "strategy", "cunning", "stealth", "getting away with it"],
    8: ["entrapment", "self-imposed limitation", "victim mentality", "paralysis", "fear"],
    9: ["anxiety", "nightmares", "worry", "overthinking", "mental anguish"],
    10: ["rock bottom", "endings", "betrayal", "defeat", "crisis"],
    11: ["curiosity", "vigilance", "new ideas", "truth-seeker", "mental agility"],
    12: ["ambition", "action", "determination", "charge ahead", "single-mindedness"],
    13: ["clarity", "independence", "perceptive", "directness", "experience"],
    14: ["intellectual power", "truth", "authority", "discernment", "justice"],
  },
  reverseds: {
    1: ["confusion", "misinformation", "clouded judgment", "misuse of intellect", "brutality"],
    2: ["indecision", "information overload", "stalemate broken", "truth emerges", "emotional block"],
    3: ["recovery", "forgiveness", "healing", "releasing pain", "moving on"],
    4: ["restlessness", "burnout", "insomnia", "return to action", "unable to rest"],
    5: ["reconciliation", "compromise", "making amends", "conflict resolution", "humiliation"],
    6: ["unresolved baggage", "trapped", "resistance", "cannot move on", "return journey"],
    7: ["coming clean", "confession", "exposure", "conscience", "stealing"],
    8: ["liberation", "empowerment", "freedom", "new perspective", "self-belief"],
    9: ["release", "hopefulness", "recovery", "seeking help", "facing fears"],
    10: ["survival", "improvement", "rebuilding", "resilience", "learning from crisis"],
    11: ["gossip", "cynicism", "mental chaos", "haste", "deception"],
    12: ["recklessness", "haste", "tunnel vision", "burnout", "impulsivity"],
    13: ["coldness", "bitterness", "harsh judgment", "emotional distance", "cruelty"],
    14: ["manipulation", "abuse of power", "cold rationality", "dogmatism", "intimidation"],
  },
  descriptions: {
    1: "A crowned sword emerges from a cloud, piercing through the fog of confusion. The Ace of Swords represents mental clarity, a breakthrough idea, and the triumph of truth.",
    2: "A blindfolded woman balances two swords across her chest, seated before a moonlit sea. It represents a painful impasse — a choice the heart cannot yet make.",
    3: "Three swords pierce a heart against a stormy sky. This iconic image speaks to profound heartbreak, betrayal, and the necessary pain that precedes emotional healing.",
    4: "A knight lies in peaceful repose within a chapel, three swords above and one below. It prescribes rest, meditation, and mental recovery after a period of strife.",
    5: "A smirking victor gathers three swords while two figures retreat. This card exposes the hollow nature of victory won through cruelty — a warning against winning at all costs.",
    6: "A ferryman poles a woman and child across still waters, six swords planted in the boat. It marks a bittersweet transition — moving from turmoil toward calmer shores.",
    7: "A figure tiptoes away from a camp with five swords in hand, glancing back. It represents cunning, evasion, and the strategic removal of oneself from a risky situation.",
    8: "A bound and blindfolded woman stands encircled by eight swords. The prison is largely self-imposed — the card calls for recognizing that the door is open if she dares to see it.",
    9: "A figure sits up in bed, head in hands, nine swords hanging overhead. This is the card of anxiety, nightmares, and the mind's darkest hour before dawn breaks.",
    10: "A figure lies face down, ten swords plunged into the back. It signals rock bottom — but with the darkest hour comes the promise that sunrise is already on the horizon.",
    11: "The Page stands alert, sword raised, scouting the intellectual landscape. She embodies curiosity, mental agility, and the restless pursuit of truth and new ideas.",
    12: "The Knight charges headlong into battle, sword extended. He represents fierce ambition and intellectual drive — brilliant and determined, but sometimes blind to consequences.",
    13: "The Queen sits in profile, sword upright, hand extended. She is the clear-eyed thinker — perceptive, independent, and unafraid to speak hard truths earned through experience.",
    14: "The King sits in judgment, sword held aloft. He is the master of logic and law — a figure of intellectual authority, decisive judgment, and unwavering commitment to truth.",
  },
};

// =========================================================================
// Suit of Pentacles (Earth — material world, wealth, health, security)
// =========================================================================

const pentaclesConfig: SuitConfig = {
  suit: "pentacles",
  element: "earth",
  names: {
    1: "Ace of Pentacles",
    2: "Two of Pentacles",
    3: "Three of Pentacles",
    4: "Four of Pentacles",
    5: "Five of Pentacles",
    6: "Six of Pentacles",
    7: "Seven of Pentacles",
    8: "Eight of Pentacles",
    9: "Nine of Pentacles",
    10: "Ten of Pentacles",
    11: "Page of Pentacles",
    12: "Knight of Pentacles",
    13: "Queen of Pentacles",
    14: "King of Pentacles",
  },
  uprights: {
    1: ["opportunity", "prosperity", "new venture", "manifestation", "abundance"],
    2: ["balance", "adaptability", "juggling", "multitasking", "prioritization"],
    3: ["teamwork", "collaboration", "skill-building", "mastery", "craftsmanship"],
    4: ["security", "control", "hoarding", "stability", "possessiveness"],
    5: ["hardship", "poverty", "isolation", "material loss", "insecurity"],
    6: ["generosity", "charity", "sharing", "receiving", "support"],
    7: ["patience", "assessment", "reflection", "long-term reward", "growth"],
    8: ["diligence", "craftsmanship", "dedication", "repetition", "skill refinement"],
    9: ["abundance", "independence", "luxury", "self-sufficiency", "enjoyment"],
    10: ["legacy", "wealth", "family", "inheritance", "permanence"],
    11: ["ambition", "study", "grounding", "new opportunity", "practical learning"],
    12: ["efficiency", "routine", "persistence", "hard work", "steadfastness"],
    13: ["nurturing", "practicality", "comfort", "provider", "security"],
    14: ["wealth", "prosperity", "stewardship", "discipline", "mastery"],
  },
  reverseds: {
    1: ["missed chance", "greed", "poor investment", "financial loss", "scarcity"],
    2: ["disorganization", "overwhelm", "imbalance", "drop the ball", "overextension"],
    3: ["lack of teamwork", "poor quality", "disrespect", "mediocrity", "conflict"],
    4: ["greed", "materialism", "fear of loss", "generosity blocked", "financial insecurity"],
    5: ["recovery", "return to community", "spiritual wealth", "hope renewed", "finding help"],
    6: ["stinginess", "debt", "inequality", "one-sided giving", "dependency"],
    7: ["impatience", "poor results", "hasty decisions", "wasted effort", "setbacks"],
    8: ["lack of quality", "laziness", "boredom", "cutting corners", "unfulfilling work"],
    9: ["dependence", "financial mismanagement", "isolation", "overindulgence", "recklessness"],
    10: ["family conflict", "financial failure", "loss of inheritance", "unstable legacy", "burden"],
    11: ["procrastination", "lack of commitment", "impracticality", "immaturity", "wasted potential"],
    12: ["laziness", "stagnation", "perfectionism", "apathy", "rigidity"],
    13: ["neglect", "financial insecurity", "smothering", "disorder", "hoarding"],
    14: ["greed", "corruption", "material obsession", "stinginess", "poor stewardship"],
  },
  descriptions: {
    1: "A divine hand presents a single golden coin through a garden archway. The Ace of Pentacles heralds a tangible new beginning — financial opportunity, seed capital, or a grounded venture.",
    2: "A juggler dances with two coins bound by infinity, ships tossing on distant waves. It represents the balancing act of daily resources, adaptability, and the need to prioritize wisely.",
    3: "An artisan discusses plans with two patrons inside a cathedral. This card celebrates skilled collaboration, the pursuit of mastery, and the dignity of craftsmanship well done.",
    4: "A figure clutches a coin to his heart, with one balanced on his crown and two underfoot. It represents financial security, but warns of the line between prudence and miserly hoarding.",
    5: "Two ragged figures walk past a lit chapel window in the snow. The Five of Pentacles speaks to material hardship and spiritual isolation — but the sanctuary is closer than they know.",
    6: "A merchant distributes coins from balanced scales to two beggars. This card embodies generosity, charity, and the flow of giving and receiving in material balance.",
    7: "A gardener pauses, leaning on his hoe, surveying growing pentacle-laden vines. It calls for patience — your investment is taking root, and now is the time to reflect before the harvest.",
    8: "A craftsman meticulously stamps coins, one at a time, fully absorbed in his work. It celebrates disciplined practice, steady improvement, and the quiet pride of doing things right.",
    9: "A graceful woman stands in a lush garden, a bird perched on her hand, nine coins around her. She embodies the reward of self-sufficiency — refined, independent, and at ease.",
    10: "Three generations gather beneath an archway adorned with coins, dogs at their feet. It represents lasting wealth, family legacy, and the security that transcends a single lifetime.",
    11: "The Page gazes at a single pentacle, cupped in both hands. She represents the eager student — grounded, ambitious, and ready to invest in learning and practical growth.",
    12: "The Knight sits on a heavy draft horse, holding a single coin, utterly still. He embodies methodical persistence — not flashy, but unstoppable in his steady march toward the goal.",
    13: "The Queen sits in a verdant throne, coin in lap, surrounded by abundance. She is the nurturer who makes a house a home — practical, warm, and master of earthly comfort.",
    14: "The King reclines among vines and coins, scepter and coin in hand. He is the ultimate steward of wealth — experienced, disciplined, and capable of building lasting prosperity.",
  },
};

// =========================================================================
// Assemble & Export
// =========================================================================

/** The complete 78-card Tarot deck, ordered by arcana (Major first, then suits). */
export const tarotDeck: TarotCard[] = [
  ...majorArcana,
  ...buildSuit(wandsConfig),
  ...buildSuit(cupsConfig),
  ...buildSuit(swordsConfig),
  ...buildSuit(pentaclesConfig),
];

/** Lookup a single card by its id. */
export function getCardById(id: string): TarotCard | undefined {
  return tarotDeck.find((c) => c.id === id);
}

/** Get all cards belonging to a specific arcana. */
export function getCardsByArcana(arcana: ArcanaType): TarotCard[] {
  return tarotDeck.filter((c) => c.arcana === arcana);
}

/** The number of cards in the full deck. */
export const TAROT_DECK_SIZE = 78;
