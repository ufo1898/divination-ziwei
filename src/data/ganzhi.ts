// =============================================================================
// divination-platform — 干支 & Tarot reference data
// =============================================================================
// Covers: Heavenly Stems, Earthly Branches, 60-Jiazi cycle, Five Elements,
// 24 Solar Terms, and all 78 Tarot cards. Structured for both visualization
// (icons, colors, positions) and AI interpretation (meanings, associations).
// =============================================================================

// -----------------------------------------------------------------------------
// Shared enums & literal types
// -----------------------------------------------------------------------------

export type YinYang = "阳" | "阴";
export type ElementType = "木" | "火" | "土" | "金" | "水";
export type Direction = "东" | "南" | "西" | "北" | "中";
export type Season = "春" | "夏" | "长夏" | "秋" | "冬";
export type SexagenaryIndex = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9; // 10-stem index
export type BranchIndex = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11; // 12-branch index

// =============================================================================
// 1. Ten Heavenly Stems (十天干)
// =============================================================================

export interface HeavenlyStem {
  index: number; // 0-9, used to compute sexagenary cycle
  name: string; // Chinese character
  pinyin: string;
  element: ElementType;
  yinYang: YinYang;
  direction: Direction;
  /** Associated organ / meridian (TCM). */
  organ: string;
  /** Personality / symbolic keywords for AI interpretation. */
  keywords: string;
}

export const HEAVENLY_STEMS: readonly HeavenlyStem[] = [
  // Yang Wood — pioneer, leader
  { index: 0, name: "甲", pinyin: "jiǎ", element: "木", yinYang: "阳", direction: "东", organ: "胆", keywords: "开创 领导 正直 刚健 乔木" },
  // Yin Wood — gentle, adaptive
  { index: 1, name: "乙", pinyin: "yǐ", element: "木", yinYang: "阴", direction: "东", organ: "肝", keywords: "柔韧 变通 细腻 花草 攀附" },
  // Yang Fire — bright, passionate
  { index: 2, name: "丙", pinyin: "bǐng", element: "火", yinYang: "阳", direction: "南", organ: "小肠", keywords: "热情 光明 慷慨 太阳 显耀" },
  // Yin Fire — warm, flickering
  { index: 3, name: "丁", pinyin: "dīng", element: "火", yinYang: "阴", direction: "南", organ: "心", keywords: "温暖 内敛 洞察 烛火 智慧" },
  // Yang Earth — stable, mountain
  { index: 4, name: "戊", pinyin: "wù", element: "土", yinYang: "阳", direction: "中", organ: "胃", keywords: "厚重 稳重 诚信 城墙 承载" },
  // Yin Earth — fertile, nurturing
  { index: 5, name: "己", pinyin: "jǐ", element: "土", yinYang: "阴", direction: "中", organ: "脾", keywords: "包容 滋养 细腻 田园 谦卑" },
  // Yang Metal — hard, righteous
  { index: 6, name: "庚", pinyin: "gēng", element: "金", yinYang: "阳", direction: "西", organ: "大肠", keywords: "刚毅 果断 义气 刀剑 变革" },
  // Yin Metal — refined, beautiful
  { index: 7, name: "辛", pinyin: "xīn", element: "金", yinYang: "阴", direction: "西", organ: "肺", keywords: "精致 敏锐 贵气 珠宝 雕琢" },
  // Yang Water — vast, oceanic
  { index: 8, name: "壬", pinyin: "rén", element: "水", yinYang: "阳", direction: "北", organ: "膀胱", keywords: "浩瀚 流动 智慧 江河 奔放" },
  // Yin Water — deep, mysterious
  { index: 9, name: "癸", pinyin: "guǐ", element: "水", yinYang: "阴", direction: "北", organ: "肾", keywords: "深邃 内藏 灵性 雨露 玄秘" },
] as const;

// =============================================================================
// 2. Twelve Earthly Branches (十二地支)
// =============================================================================

export interface EarthlyBranch {
  index: BranchIndex;
  name: string;
  pinyin: string;
  /** Primary element (本气). */
  element: ElementType;
  yinYang: YinYang;
  animal: string;
  /** Chinese double-hour period (时辰). */
  doubleHour: string;
  /** Approximate clock time for this double-hour. */
  clockTime: string;
  /** Corresponding Western zodiac sign (sidereal approx). */
  zodiacSign: string;
  season: Season;
  direction: Direction;
  /** Hidden heavenly stems (藏干) in order: main → secondary → residual. */
  hiddenStems: number[];
  /** Keywords for AI interpretation. */
  keywords: string;
}

export const EARTHLY_BRANCHES: readonly EarthlyBranch[] = [
  {
    index: 0, name: "子", pinyin: "zǐ", element: "水", yinYang: "阳",
    animal: "鼠", doubleHour: "子时", clockTime: "23:00–01:00",
    zodiacSign: "水瓶座", season: "冬", direction: "北",
    hiddenStems: [9], // 癸
    keywords: "智慧 隐秘 开端 灵动 生殖",
  },
  {
    index: 1, name: "丑", pinyin: "chǒu", element: "土", yinYang: "阴",
    animal: "牛", doubleHour: "丑时", clockTime: "01:00–03:00",
    zodiacSign: "摩羯座", season: "冬", direction: "北",
    hiddenStems: [5, 9, 7], // 己 癸 辛
    keywords: "稳重 忍耐 积累 固执 仓库",
  },
  {
    index: 2, name: "寅", pinyin: "yín", element: "木", yinYang: "阳",
    animal: "虎", doubleHour: "寅时", clockTime: "03:00–05:00",
    zodiacSign: "射手座", season: "春", direction: "东",
    hiddenStems: [0, 2, 4], // 甲 丙 戊
    keywords: "勇猛 开创 爆发 权威 新生",
  },
  {
    index: 3, name: "卯", pinyin: "mǎo", element: "木", yinYang: "阴",
    animal: "兔", doubleHour: "卯时", clockTime: "05:00–07:00",
    zodiacSign: "天蝎座", season: "春", direction: "东",
    hiddenStems: [1], // 乙
    keywords: "柔美 敏捷 桃花 艺术 生长",
  },
  {
    index: 4, name: "辰", pinyin: "chén", element: "土", yinYang: "阳",
    animal: "龙", doubleHour: "辰时", clockTime: "07:00–09:00",
    zodiacSign: "天秤座", season: "春", direction: "中",
    hiddenStems: [4, 1, 9], // 戊 乙 癸
    keywords: "威严 变幻 水库 龙德 震荡",
  },
  {
    index: 5, name: "巳", pinyin: "sì", element: "火", yinYang: "阴",
    animal: "蛇", doubleHour: "巳时", clockTime: "09:00–11:00",
    zodiacSign: "处女座", season: "夏", direction: "南",
    hiddenStems: [2, 6, 4], // 丙 庚 戊
    keywords: "智慧 狡黠 蜕变 热情 驿马",
  },
  {
    index: 6, name: "午", pinyin: "wǔ", element: "火", yinYang: "阳",
    animal: "马", doubleHour: "午时", clockTime: "11:00–13:00",
    zodiacSign: "狮子座", season: "夏", direction: "南",
    hiddenStems: [3, 5], // 丁 己
    keywords: "光明 奔放 顶峰 礼仪 竞争",
  },
  {
    index: 7, name: "未", pinyin: "wèi", element: "土", yinYang: "阴",
    animal: "羊", doubleHour: "未时", clockTime: "13:00–15:00",
    zodiacSign: "巨蟹座", season: "夏", direction: "中",
    hiddenStems: [5, 3, 1], // 己 丁 乙
    keywords: "温顺 包容 药库 和谐 收藏",
  },
  {
    index: 8, name: "申", pinyin: "shēn", element: "金", yinYang: "阳",
    animal: "猴", doubleHour: "申时", clockTime: "15:00–17:00",
    zodiacSign: "双子座", season: "秋", direction: "西",
    hiddenStems: [6, 8, 4], // 庚 壬 戊
    keywords: "机灵 变通 传送 革新 好动",
  },
  {
    index: 9, name: "酉", pinyin: "yǒu", element: "金", yinYang: "阴",
    animal: "鸡", doubleHour: "酉时", clockTime: "17:00–19:00",
    zodiacSign: "金牛座", season: "秋", direction: "西",
    hiddenStems: [7], // 辛
    keywords: "精致 锐利 桃花 口才 收获",
  },
  {
    index: 10, name: "戌", pinyin: "xū", element: "土", yinYang: "阳",
    animal: "狗", doubleHour: "戌时", clockTime: "19:00–21:00",
    zodiacSign: "白羊座", season: "秋", direction: "中",
    hiddenStems: [4, 7, 3], // 戊 辛 丁
    keywords: "忠诚 守护 火库 警惕 终结",
  },
  {
    index: 11, name: "亥", pinyin: "hài", element: "水", yinYang: "阴",
    animal: "猪", doubleHour: "亥时", clockTime: "21:00–23:00",
    zodiacSign: "双鱼座", season: "冬", direction: "北",
    hiddenStems: [8, 0], // 壬 甲
    keywords: "福气 包容 木库 终结 混沌",
  },
] as const;

// =============================================================================
// 3. Sixty Jiazi Cycle (六十甲子)
// =============================================================================

export interface SexagenaryTerm {
  /** 0-59 position in the cycle. */
  index: number;
  /** Combined name (e.g. "甲子"). */
  name: string;
  /** Index into HEAVENLY_STEMS (0-9). */
  stemIndex: number;
  /** Index into EARTHLY_BRANCHES (0-11). */
  branchIndex: number;
  /** Nayin (纳音) five-element classification for this pair. */
  nayinElement: string;
  /** Brief interpretive note. */
  note: string;
}

/**
 * Build the 60-term sexagenary cycle.
 * Each term pairs stem[i%10] with branch[i%12].
 */
function buildSexagenaryCycle(): SexagenaryTerm[] {
  // Nayin (纳音) lookup — 30 pairs, each repeated twice across the 60-cycle.
  const nayin30: string[] = [
    "海中金", "炉中火", "大林木", "路旁土", "剑锋金", "山头火",
    "涧下水", "城头土", "白蜡金", "杨柳木", "泉中水", "屋上土",
    "霹雳火", "松柏木", "流年水", "沙中金", "山下火", "平地木",
    "壁上土", "金箔金", "覆灯火", "天河水", "大驿土", "钗钏金",
    "桑柘木", "大溪水", "沙中土", "天上火", "石榴木", "大海水",
  ];

  const notes = [
    "金藏海底，待时而发", "火在炉中，温养待用", "栋梁之材，根深叶茂",
    "路途通达，承载万物", "锋芒毕露，锐不可当", "野火燎原，其势熊熊",
    "清流婉转，源源不绝", "城墙稳固，守护一方", "蜡炬成灰，光明照人",
    "垂柳依依，柔情万千", "甘泉涌出，润泽四方", "屋檐之下，安稳度日",
    "雷霆万钧，震惊百里", "松柏长青，岁寒不凋", "流水不腐，生生不息",
    "沙里淘金，精粹难得", "山下之火，暗藏热力", "平原之木，广袤无垠",
    "壁立千仞，无欲则刚", "金箔装饰，华丽在外", "灯火覆盏，暗藏光明",
    "天河之水，浩瀚无穷", "驿站通达，奔波劳碌", "钗钏金饰，精雕细琢",
    "桑梓之地，养蚕织锦", "溪流汇聚，终成江河", "沙中之土，散而不聚",
    "天火普照，万物生辉", "石榴多子，家运兴旺", "大海纳川，无边无际",
  ];

  const result: SexagenaryTerm[] = [];
  for (let i = 0; i < 60; i++) {
    const s = i % 10;
    const b = i % 12;
    const stem = HEAVENLY_STEMS[s];
    const branch = EARTHLY_BRANCHES[b];
    result.push({
      index: i,
      name: `${stem.name}${branch.name}`,
      stemIndex: s,
      branchIndex: b,
      nayinElement: nayin30[i % 30],
      note: notes[i % 30],
    });
  }
  return result;
}

export const SEXAGENARY_CYCLE: readonly SexagenaryTerm[] = buildSexagenaryCycle();

// =============================================================================
// 4. Five Elements (五行) — Generation & Control Cycles
// =============================================================================

export interface FiveElementDef {
  element: ElementType;
  direction: Direction;
  season: Season;
  color: string;
  /** Hex color code for visualization. */
  colorHex: string;
  flavor: string;
  organ: string;
  emotion: string;
  /** Order in the generation cycle (1-5). */
  generationOrder: number;
  /** The element it generates (生). */
  generates: ElementType;
  /** The element that generates it (被生). */
  generatedBy: ElementType;
  /** The element it controls (克). */
  controls: ElementType;
  /** The element that controls it (被克). */
  controlledBy: ElementType;
  keywords: string;
}

export const FIVE_ELEMENTS: readonly FiveElementDef[] = [
  {
    element: "木", direction: "东", season: "春", color: "青", colorHex: "#4CAF50",
    flavor: "酸", organ: "肝", emotion: "怒",
    generationOrder: 1, generates: "火", generatedBy: "水",
    controls: "土", controlledBy: "金",
    keywords: "生长 条达 仁爱 升发 曲直",
  },
  {
    element: "火", direction: "南", season: "夏", color: "赤", colorHex: "#F44336",
    flavor: "苦", organ: "心", emotion: "喜",
    generationOrder: 2, generates: "土", generatedBy: "木",
    controls: "金", controlledBy: "水",
    keywords: "炎上 温暖 礼仪 明亮 升腾",
  },
  {
    element: "土", direction: "中", season: "长夏", color: "黄", colorHex: "#FFC107",
    flavor: "甘", organ: "脾", emotion: "思",
    generationOrder: 3, generates: "金", generatedBy: "火",
    controls: "水", controlledBy: "木",
    keywords: "稼穑 承载 诚信 化育 敦厚",
  },
  {
    element: "金", direction: "西", season: "秋", color: "白", colorHex: "#9E9E9E",
    flavor: "辛", organ: "肺", emotion: "悲",
    generationOrder: 4, generates: "水", generatedBy: "土",
    controls: "木", controlledBy: "火",
    keywords: "从革 收敛 义气 肃杀 坚韧",
  },
  {
    element: "水", direction: "北", season: "冬", color: "黑", colorHex: "#2196F3",
    flavor: "咸", organ: "肾", emotion: "恐",
    generationOrder: 5, generates: "木", generatedBy: "金",
    controls: "火", controlledBy: "土",
    keywords: "润下 闭藏 智慧 流动 寒凉",
  },
] as const;

/**
 * Generation cycle edge: element A → element B (A 生 B).
 */
export interface ElementCycleEdge {
  from: ElementType;
  to: ElementType;
  relation: "生" | "克";
  description: string;
}

export const GENERATION_CYCLE: readonly ElementCycleEdge[] = [
  { from: "木", to: "火", relation: "生", description: "木生火 — 钻木取火，木为火之母" },
  { from: "火", to: "土", relation: "生", description: "火生土 — 火烬成灰，火为土之母" },
  { from: "土", to: "金", relation: "生", description: "土生金 — 土中出矿，土为金之母" },
  { from: "金", to: "水", relation: "生", description: "金生水 — 金销熔为液，金为水之母" },
  { from: "水", to: "木", relation: "生", description: "水生木 — 水润泽草木，水为木之母" },
] as const;

export const CONTROL_CYCLE: readonly ElementCycleEdge[] = [
  { from: "木", to: "土", relation: "克", description: "木克土 — 树根破土，木制土" },
  { from: "土", to: "水", relation: "克", description: "土克水 — 堤坝拦水，土制水" },
  { from: "水", to: "火", relation: "克", description: "水克火 — 水能灭火，水制火" },
  { from: "火", to: "金", relation: "克", description: "火克金 — 烈火熔金，火制金" },
  { from: "金", to: "木", relation: "克", description: "金克木 — 斧斫树木，金制木" },
] as const;

// =============================================================================
// 5. Twenty-Four Solar Terms (二十四节气)
// =============================================================================

export interface SolarTerm {
  /** 0-23 index within the year (starts at 立春, the traditional Chinese year start). */
  index: number;
  name: string;
  pinyin: string;
  /** English translation. */
  english: string;
  /** Jie (节) or Qi (气) — they alternate. */
  type: "节" | "气";
  /** Approximate Gregorian month. */
  month: number;
  /** Approximate day range in that month. */
  dayRange: string;
  /** Approximate solar longitude in degrees. */
  solarLongitude: number;
  /** Seasonal context. */
  season: Season;
  /** Brief meaning for AI interpretation. */
  meaning: string;
}

export const SOLAR_TERMS: readonly SolarTerm[] = [
  { index: 0,  name: "立春", pinyin: "Lìchūn", english: "Spring Begins",     type: "节", month: 2,  dayRange: "3–5",   solarLongitude: 315, season: "春",   meaning: "东风解冻，万物复苏，一年的开始" },
  { index: 1,  name: "雨水", pinyin: "Yǔshuǐ", english: "Rain Water",         type: "气", month: 2,  dayRange: "18–20", solarLongitude: 330, season: "春",   meaning: "冰雪消融，降水渐增，草木萌动" },
  { index: 2,  name: "惊蛰", pinyin: "Jīngzhé", english: "Awakening Insects", type: "节", month: 3,  dayRange: "5–7",   solarLongitude: 345, season: "春",   meaning: "春雷乍动，蛰虫惊醒，万物生机" },
  { index: 3,  name: "春分", pinyin: "Chūnfēn", english: "Spring Equinox",    type: "气", month: 3,  dayRange: "20–22", solarLongitude: 0,   season: "春",   meaning: "昼夜平分，阴阳平衡，耕种大忙" },
  { index: 4,  name: "清明", pinyin: "Qīngmíng", english: "Clear and Bright",  type: "节", month: 4,  dayRange: "4–6",   solarLongitude: 15,  season: "春",   meaning: "天清地明，踏青祭祖，气清景明" },
  { index: 5,  name: "谷雨", pinyin: "Gǔyǔ",    english: "Grain Rain",        type: "气", month: 4,  dayRange: "19–21", solarLongitude: 30,  season: "春",   meaning: "雨生百谷，播种希望，春雨贵如油" },
  { index: 6,  name: "立夏", pinyin: "Lìxià",    english: "Summer Begins",     type: "节", month: 5,  dayRange: "5–7",   solarLongitude: 45,  season: "夏",   meaning: "万物繁茂，温度攀升，夏季开启" },
  { index: 7,  name: "小满", pinyin: "Xiǎomǎn",  english: "Grain Buds",        type: "气", month: 5,  dayRange: "20–22", solarLongitude: 60,  season: "夏",   meaning: "麦粒渐满，小得盈满，物致于此" },
  { index: 8,  name: "芒种", pinyin: "Mángzhòng",english: "Grain in Ear",      type: "节", month: 6,  dayRange: "5–7",   solarLongitude: 75,  season: "夏",   meaning: "有芒作物可种，忙种忙收，时不我待" },
  { index: 9,  name: "夏至", pinyin: "Xiàzhì",   english: "Summer Solstice",   type: "气", month: 6,  dayRange: "20–22", solarLongitude: 90,  season: "夏",   meaning: "阳极阴生，白昼最长，一阴始生" },
  { index: 10, name: "小暑", pinyin: "Xiǎoshǔ",  english: "Minor Heat",        type: "节", month: 7,  dayRange: "6–8",   solarLongitude: 105, season: "夏",   meaning: "暑气渐盛，尚未极热，伏天将近" },
  { index: 11, name: "大暑", pinyin: "Dàshǔ",    english: "Major Heat",        type: "气", month: 7,  dayRange: "22–24", solarLongitude: 120, season: "夏",   meaning: "炎炎酷暑，一年最热，湿热交蒸" },
  { index: 12, name: "立秋", pinyin: "Lìqiū",    english: "Autumn Begins",     type: "节", month: 8,  dayRange: "7–9",   solarLongitude: 135, season: "秋",   meaning: "凉风至，白露降，秋意初现" },
  { index: 13, name: "处暑", pinyin: "Chùshǔ",   english: "Limit of Heat",     type: "气", month: 8,  dayRange: "22–24", solarLongitude: 150, season: "秋",   meaning: "暑气消散，秋高气爽，炎热终结" },
  { index: 14, name: "白露", pinyin: "Báilù",    english: "White Dew",         type: "节", month: 9,  dayRange: "7–9",   solarLongitude: 165, season: "秋",   meaning: "露凝而白，天气转凉，秋意渐浓" },
  { index: 15, name: "秋分", pinyin: "Qiūfēn",   english: "Autumn Equinox",    type: "气", month: 9,  dayRange: "22–24", solarLongitude: 180, season: "秋",   meaning: "昼夜平分，秋收大忙，阴阳再衡" },
  { index: 16, name: "寒露", pinyin: "Hánlù",    english: "Cold Dew",          type: "节", month: 10, dayRange: "7–9",   solarLongitude: 195, season: "秋",   meaning: "露水寒凉，鸿雁来宾，菊花盛放" },
  { index: 17, name: "霜降", pinyin: "Shuāngjiàng",english: "Frost Descent",   type: "气", month: 10, dayRange: "23–24", solarLongitude: 210, season: "秋",   meaning: "气肃而凝，露结为霜，万物收藏" },
  { index: 18, name: "立冬", pinyin: "Lìdōng",   english: "Winter Begins",     type: "节", month: 11, dayRange: "7–8",   solarLongitude: 225, season: "冬",   meaning: "水始冰，地始冻，万物闭藏" },
  { index: 19, name: "小雪", pinyin: "Xiǎoxuě",  english: "Minor Snow",        type: "气", month: 11, dayRange: "22–23", solarLongitude: 240, season: "冬",   meaning: "雪落未盛，寒气渐深，天地始肃" },
  { index: 20, name: "大雪", pinyin: "Dàxuě",    english: "Major Snow",        type: "节", month: 12, dayRange: "6–8",   solarLongitude: 255, season: "冬",   meaning: "雪盛河封，阴气极盛，瑞雪兆丰年" },
  { index: 21, name: "冬至", pinyin: "Dōngzhì",  english: "Winter Solstice",   type: "气", month: 12, dayRange: "21–23", solarLongitude: 270, season: "冬",   meaning: "阴极阳生，白昼最短，一阳来复" },
  { index: 22, name: "小寒", pinyin: "Xiǎohán",  english: "Minor Cold",        type: "节", month: 1,  dayRange: "5–7",   solarLongitude: 285, season: "冬",   meaning: "寒未至极，冰封大地，梅花初绽" },
  { index: 23, name: "大寒", pinyin: "Dàhán",    english: "Major Cold",        type: "气", month: 1,  dayRange: "20–21", solarLongitude: 300, season: "冬",   meaning: "一年最寒，冰天雪地，静待春回" },
] as const;

// =============================================================================
// 6. Tarot — All 78 Cards
// =============================================================================

export type TarotSuit = "major" | "wands" | "cups" | "swords" | "pentacles";
export type TarotArcana = "major" | "minor";

export interface TarotCard {
  id: string;
  /** 0 for Fool, 1-21 for Magician→World; suit cards numbered 1-14 (Ace→King). */
  number: number;
  suit: TarotSuit;
  arcana: TarotArcana;
  name: string;
  nameCn: string;
  /** Elemental association. */
  element: string;
  /** 3-5 upright interpretation keywords for AI & visualization. */
  upright: string;
  /** 3-5 reversed interpretation keywords. */
  reversed: string;
  /** Single emoji for quick display. */
  emoji: string;
}

/** Major Arcana — 22 cards (Fool = 0, Magician = 1, …, World = 21). */
export const MAJOR_ARCANA: readonly TarotCard[] = [
  { id: "m00", number: 0,  suit: "major", arcana: "major", element: "风", emoji: "🃏", name: "The Fool",         nameCn: "愚者",   upright: "新的开始 冒险 天真 自由 无限可能", reversed: "鲁莽 疏忽 犹豫 逃避现实" },
  { id: "m01", number: 1,  suit: "major", arcana: "major", element: "风", emoji: "🎩", name: "The Magician",      nameCn: "魔术师", upright: "创造力 技能 意志力 显化 专注", reversed: "欺骗 操纵 能力不足 计划受阻" },
  { id: "m02", number: 2,  suit: "major", arcana: "major", element: "水", emoji: "🌙", name: "The High Priestess",nameCn: "女祭司", upright: "直觉 潜意识 神秘 内在智慧 静观", reversed: "忽视直觉 秘密泄露 表面化" },
  { id: "m03", number: 3,  suit: "major", arcana: "major", element: "土", emoji: "👑", name: "The Empress",       nameCn: "皇后",   upright: "丰饶 母性 滋养 感官享受 创造力", reversed: "依赖 停滞 匮乏 忽视自我" },
  { id: "m04", number: 4,  suit: "major", arcana: "major", element: "火", emoji: "🏛️", name: "The Emperor",       nameCn: "皇帝",   upright: "权威 结构 纪律 稳定 领导力", reversed: "暴政 僵化 失控 滥用权力" },
  { id: "m05", number: 5,  suit: "major", arcana: "major", element: "土", emoji: "📖", name: "The Hierophant",    nameCn: "教皇",   upright: "传统 教育 信仰 仪式 精神指引", reversed: "反叛 非正统 教条主义 盲从" },
  { id: "m06", number: 6,  suit: "major", arcana: "major", element: "风", emoji: "💕", name: "The Lovers",        nameCn: "恋人",   upright: "爱情 和谐 选择 价值观一致 结合", reversed: "分离 背叛 价值观冲突 犹豫不决" },
  { id: "m07", number: 7,  suit: "major", arcana: "major", element: "水", emoji: "🐎", name: "The Chariot",       nameCn: "战车",   upright: "胜利 决心 掌控 行动力 突破", reversed: "失控 挫折 方向迷茫 鲁莽冒进" },
  { id: "m08", number: 8,  suit: "major", arcana: "major", element: "火", emoji: "🦁", name: "Strength",          nameCn: "力量",   upright: "勇气 耐心 内在力量 驯服本能", reversed: "软弱 失控 缺乏自信 滥用蛮力" },
  { id: "m09", number: 9,  suit: "major", arcana: "major", element: "土", emoji: "🏮", name: "The Hermit",        nameCn: "隐士",   upright: "内省 独处 智慧指引 沉思 求真", reversed: "孤立 逃避 固步自封 错误指引" },
  { id: "m10", number: 10, suit: "major", arcana: "major", element: "火", emoji: "🎡", name: "Wheel of Fortune",  nameCn: "命运之轮", upright: "命运转折 契机 循环 因果 运气", reversed: "厄运 失控 停滞 抗拒变化" },
  { id: "m11", number: 11, suit: "major", arcana: "major", element: "风", emoji: "⚖️", name: "Justice",           nameCn: "正义",   upright: "公正 因果 真理 平衡 责任", reversed: "不公 偏见 逃避责任 执法不严" },
  { id: "m12", number: 12, suit: "major", arcana: "major", element: "水", emoji: "🪢", name: "The Hanged Man",    nameCn: "倒吊人", upright: "牺牲 换位思考 放下 等待 顿悟", reversed: "无谓牺牲 拖延 固执 错过契机" },
  { id: "m13", number: 13, suit: "major", arcana: "major", element: "水", emoji: "💀", name: "Death",             nameCn: "死神",   upright: "终结 转型 放下过去 新生 蜕变", reversed: "抗拒改变 停滞 恐惧 腐朽" },
  { id: "m14", number: 14, suit: "major", arcana: "major", element: "火", emoji: "🏺", name: "Temperance",        nameCn: "节制",   upright: "平衡 调和 耐心 中庸之道 融合", reversed: "失衡 极端 缺乏节制 冲突" },
  { id: "m15", number: 15, suit: "major", arcana: "major", element: "土", emoji: "⛓️", name: "The Devil",          nameCn: "恶魔",   upright: "欲望 束缚 物质主义 执念 阴影", reversed: "解放 觉醒 挣脱束缚 面对阴影" },
  { id: "m16", number: 16, suit: "major", arcana: "major", element: "火", emoji: "🗼", name: "The Tower",         nameCn: "高塔",   upright: "骤变 崩塌 真相揭露 危机 颠覆", reversed: "抗拒改变 延缓灾难 侥幸逃脱" },
  { id: "m17", number: 17, suit: "major", arcana: "major", element: "风", emoji: "⭐", name: "The Star",           nameCn: "星星",   upright: "希望 疗愈 灵感 宁静 信念", reversed: "绝望 缺乏信心 失望 迷失方向" },
  { id: "m18", number: 18, suit: "major", arcana: "major", element: "水", emoji: "🌕", name: "The Moon",           nameCn: "月亮",   upright: "幻觉 恐惧 潜意识 迷惑 直觉", reversed: "真相浮现 恐惧消散 混乱终结" },
  { id: "m19", number: 19, suit: "major", arcana: "major", element: "火", emoji: "☀️", name: "The Sun",            nameCn: "太阳",   upright: "快乐 成功 活力 清晰 温暖", reversed: "阴霾 延迟满足 缺乏热情 消沉" },
  { id: "m20", number: 20, suit: "major", arcana: "major", element: "火", emoji: "📯", name: "Judgement",         nameCn: "审判",   upright: "觉醒 重生 反思 召唤 解脱", reversed: "自我怀疑 拒绝觉醒 懊悔 逃避审判" },
  { id: "m21", number: 21, suit: "major", arcana: "major", element: "土", emoji: "🌍", name: "The World",         nameCn: "世界",   upright: "完成 圆满 整合 旅行 成就", reversed: "未竟 拖延 不完整 缺乏收尾" },
] as const;

/** Build all 56 Minor Arcana cards. */
function buildMinorArcana(): TarotCard[] {
  const suits: { suit: TarotSuit; element: string; emoji: string }[] = [
    { suit: "wands",     element: "火", emoji: "🪄" },
    { suit: "cups",      element: "水", emoji: "🏆" },
    { suit: "swords",    element: "风", emoji: "⚔️" },
    { suit: "pentacles", element: "土", emoji: "🪙" },
  ];

  const rankNames: Record<number, string> = {
    1: "Ace", 2: "Two", 3: "Three", 4: "Four", 5: "Five",
    6: "Six", 7: "Seven", 8: "Eight", 9: "Nine", 10: "Ten",
    11: "Page", 12: "Knight", 13: "Queen", 14: "King",
  };

  const rankNamesCn: Record<number, string> = {
    1: "一", 2: "二", 3: "三", 4: "四", 5: "五",
    6: "六", 7: "七", 8: "八", 9: "九", 10: "十",
    11: "侍从", 12: "骑士", 13: "皇后", 14: "国王",
  };

  // Concise keyword map: [suit][rank] → { upright, reversed }
  const keywords: Record<string, Record<number, { u: string; r: string }>> = {
    wands: {
      1:  { u: "灵感 新起点 潜能 热情 创造力",  r: "延迟 错失机会 缺乏方向 虚假开端" },
      2:  { u: "规划 远见 抉择 探索 前瞻",      r: "犹豫 信息不足 规划失误 受限" },
      3:  { u: "进展 扩张 远航 落实 自信",      r: "挫折 计划受阻 失望 回撤" },
      4:  { u: "稳定 庆祝 和谐 安居 成果",      r: "不安 混乱 家庭矛盾 失去平衡" },
      5:  { u: "竞争 冲突 挑战 斗志 突破",      r: "回避冲突 内耗 和解 放弃竞争" },
      6:  { u: "胜利 认可 荣耀 凯旋 自信",      r: "失败 傲慢 丢脸 缺乏认可" },
      7:  { u: "坚持 防守 勇气 抵挡 固守",      r: "被压倒 放弃 疲惫 失去立场" },
      8:  { u: "迅速 行动 消息 旅行 冲刺",      r: "延迟 停滞 阻碍 错失时机" },
      9:  { u: "坚韧 毅力 守护 最后防线",        r: "疲惫 放弃 僵化 过度防御" },
      10: { u: "重担 责任 压力 完成 承受",      r: "卸任 逃避 负担过重 释放" },
      11: { u: "探索 新消息 冒险 热情 学生",    r: "坏消息 不成熟 缺乏方向 浮躁" },
      12: { u: "行动 进取 旅行 热情 冒险家",    r: "冲动 鲁莽 拖延 方向错误" },
      13: { u: "热情 自信 领导力 魅力 独立",    r: "专横 嫉妒 缺乏信心 暴躁" },
      14: { u: "远见 领导 创业 荣誉 成熟",      r: "专横 期望过高 缺乏执行力" },
    },
    cups: {
      1:  { u: "新感情 直觉 丰盈 喜悦 灵性",    r: "空虚 情感枯竭 错失爱 压抑" },
      2:  { u: "结合 伙伴 和谐 互信 深情",      r: "分离 破裂 失衡 信任崩塌" },
      3:  { u: "庆祝 友谊 欢聚 感恩 分享",      r: "过度 孤立 社交倦怠 流言" },
      4:  { u: "沉思 倦怠 不满 重新评估",        r: "新动力 行动 清醒 机会来临" },
      5:  { u: "失落 遗憾 哀伤 放不下 聚焦缺失", r: "接受 放下 向前看 疗愈开始" },
      6:  { u: "怀旧 回忆 童真 愈合 善意",      r: "活在当下 放下过去 向前" },
      7:  { u: "幻想 选择 白日梦 迷惑 多选项",  r: "清醒 决定 脚踏实地 聚焦" },
      8:  { u: "告别 寻找更深处 撤退 舍弃",     r: "停滞 恐惧改变 徘徊 不敢走" },
      9:  { u: "愿望实现 满足 幸福 知足 感恩",  r: "不满足 奢求 缺失 不完美" },
      10: { u: "圆满 家庭幸福 和谐 高峰 归属",  r: "破裂 家庭不和 失落 疏离" },
      11: { u: "直觉 柔情 创意机会 爱慕 学生",  r: "情绪化 不成熟 幻灭 暗恋" },
      12: { u: "浪漫 魅力 追求理想 邀请 骑士",  r: "幻想破灭 情绪波动 欺骗" },
      13: { u: "温柔 共情 直觉强 照顾 贤内助",  r: "依赖 情绪勒索 压抑 不安全感" },
      14: { u: "稳重 情商高 包容 艺术鉴赏 智者",r: "情感操纵 冷漠 过度控制" },
    },
    swords: {
      1:  { u: "清晰 真理 突破 理性 正义之剑",  r: "混乱 误解 滥用理性 冷酷" },
      2:  { u: "抉择 僵局 平衡 对立统一 逃避",  r: "信息过载 无法抉择 两面受压" },
      3:  { u: "心碎 悲伤 背叛 失望 创伤",      r: "愈合 释怀 重建信任 走出阴霾" },
      4:  { u: "休息 退隐 沉思 恢复 暂避",      r: "焦虑 无法休息 被迫行动 倦怠" },
      5:  { u: "冲突 失败 屈辱 不公平竞争",      r: "和解 认输 反思 从失败中学" },
      6:  { u: "过渡 前行 放下 疗愈之旅",        r: "停滞 回不来 未解情感 卡住" },
      7:  { u: "策略 欺骗 收集情报 灵活应变",    r: "暴露 真相大白 策略失效" },
      8:  { u: "束缚 无力感 思维受限 等待",      r: "解放 突破 重获自由 果断" },
      9:  { u: "焦虑 噩梦 过度担忧 失眠 内耗",  r: "释然 希望 分享忧虑 清醒" },
      10: { u: "终结 彻底结束 谷底 背叛 埋葬",  r: "复苏 重建 回归 转机在望" },
      11: { u: "好奇 机敏 新思维 观察 学习者",  r: "口不择言 不成熟 思维散乱" },
      12: { u: "果敢 迅捷 挑战 追求理想 战士",  r: "冲动 鲁莽 不考虑后果 散漫" },
      13: { u: "理性 清晰 独立 犀利判断 独身",  r: "冷酷 刻薄 孤僻 过度批判" },
      14: { u: "权威 智慧 公正判断 逻辑 统帅",  r: "专制 冷酷 判断失误 偏见" },
    },
    pentacles: {
      1:  { u: "新机会 物质基础 丰饶 具体 种子", r: "错失机会 贪婪 物质匮乏" },
      2:  { u: "平衡 多任务 应变 灵活 兼顾",    r: "失衡 超负荷 财务紊乱" },
      3:  { u: "团队 技能 合作 工艺 学习",      r: "缺乏合作 散漫 质量低下" },
      4:  { u: "守财 控制 安全感 稳定 积累",    r: "吝啬 物欲 恐惧失去 封闭" },
      5:  { u: "匮乏 困难 孤立 物质忧虑 寒冬",  r: "恢复 援助 精神回归 回暖" },
      6:  { u: "给予 慈善 分享 慷慨 知恩",      r: "自私 施舍心态 债务 不平等" },
      7:  { u: "耐心 等待 评估 长期投资 耕耘",  r: "焦虑 不耐烦 投资失败 浪费" },
      8:  { u: "勤奋 专注 匠心 精进 踏实",      r: "单调 匠气 缺乏创新 摸鱼" },
      9:  { u: "丰盛 独立 享受 成果 自足",      r: "依赖 挥霍 过度消耗 空虚" },
      10: { u: "财富 传承 家族 永恒 圆满",      r: "家族纷争 财务损失 短暂" },
      11: { u: "务实 学习 专注 财务萌芽 学生",  r: "缺乏上进 短视 浪费机会" },
      12: { u: "勤奋 可靠 坚定 耐心 建设者",    r: "懒惰 停滞 不负责任 无趣" },
      13: { u: "务实 滋养 富足 慷慨 持家能手",  r: "物欲横流 忽视精神 不安全感" },
      14: { u: "富足 稳健 成功 务实权威 基石",  r: "贪婪 物欲 腐败 顽固不化" },
    },
  };

  const cards: TarotCard[] = [];
  for (const { suit, element, emoji } of suits) {
    const prefix = suit[0]; // w, c, s, p
    const suitName = suit.charAt(0).toUpperCase() + suit.slice(1);
    for (let rank = 1; rank <= 14; rank++) {
      const k = keywords[suit][rank];
      cards.push({
        id: `${prefix}${String(rank).padStart(2, "0")}`,
        number: rank,
        suit,
        arcana: "minor",
        element,
        emoji,
        name: `${rankNames[rank]} of ${suitName}`,
        nameCn: `${suitName === "Wands" ? "权杖" : suitName === "Cups" ? "圣杯" : suitName === "Swords" ? "宝剑" : "星币"}${rankNamesCn[rank]}`,
        upright: k.u,
        reversed: k.r,
      });
    }
  }
  return cards;
}

export const MINOR_ARCANA: readonly TarotCard[] = buildMinorArcana();

/** All 78 cards — major + minor. */
export const ALL_TAROT: readonly TarotCard[] = [
  ...MAJOR_ARCANA,
  ...MINOR_ARCANA,
] as const;

// =============================================================================
// Aggregate lookup helpers
// =============================================================================

/** O(1) lookup of a Heavenly Stem by name. */
export function getStemByName(name: string): HeavenlyStem | undefined {
  return HEAVENLY_STEMS.find((s) => s.name === name);
}

/** O(1) lookup of an Earthly Branch by name. */
export function getBranchByName(name: string): EarthlyBranch | undefined {
  return EARTHLY_BRANCHES.find((b) => b.name === name);
}

/** O(1) lookup of a Five Element by character. */
export function getElementByName(name: ElementType): FiveElementDef | undefined {
  return FIVE_ELEMENTS.find((e) => e.element === name);
}

/** O(1) lookup of a Sexagenary term by combined name (e.g. "甲子"). */
export function getSexagenaryTerm(name: string): SexagenaryTerm | undefined {
  return SEXAGENARY_CYCLE.find((t) => t.name === name);
}

/** O(1) lookup of a Tarot card by id. */
export function getTarotCard(id: string): TarotCard | undefined {
  return ALL_TAROT.find((c) => c.id === id);
}

/** Get the current year's sexagenary stem-branch pair (for 2026 = 丙午). */
export function getYearStemBranch(year: number): SexagenaryTerm {
  // The sexagenary cycle indexed so that year 4 CE = 甲子 (index 0).
  // For Western years: index = (year - 4) % 60
  const index = ((year - 4) % 60 + 60) % 60;
  return SEXAGENARY_CYCLE[index];
}
