// =============================================================================
// Bazi (八字四柱) Engine — Four Pillars of Destiny
// =============================================================================

import type { ChartData, ChartElement } from "../types";
import { DivinationType } from "../types";

export interface BaziInput {
  birthDate: string;   // ISO date YYYY-MM-DD
  birthHour: number;   // 0-23
  timezone?: string;   // default UTC+8
  gender?: "male" | "female";
}

// ---------------------------------------------------------------------------
// 10 Heavenly Stems (天干)
// ---------------------------------------------------------------------------
const STEMS = ["甲", "乙", "丙", "丁", "戊", "己", "庚", "辛", "壬", "癸"];
const STEM_ELEMENTS = ["木", "木", "火", "火", "土", "土", "金", "金", "水", "水"];
const STEM_YINYANG = ["阳", "阴", "阳", "阴", "阳", "阴", "阳", "阴", "阳", "阴"];

// ---------------------------------------------------------------------------
// 12 Earthly Branches (地支) — each with hidden stems
// ---------------------------------------------------------------------------
const BRANCHES = ["子", "丑", "寅", "卯", "辰", "巳", "午", "未", "申", "酉", "戌", "亥"];
const BRANCH_ELEMENTS = ["水", "土", "木", "木", "土", "火", "火", "土", "金", "金", "土", "水"];
const BRANCH_ANIMALS = ["鼠", "牛", "虎", "兔", "龙", "蛇", "马", "羊", "猴", "鸡", "狗", "猪"];
const HIDDEN_STEMS: Record<string, number[]> = {
  "子": [9],           // 癸
  "丑": [5, 9, 7],     // 己癸辛
  "寅": [0, 2, 4],     // 甲丙戊
  "卯": [1],           // 乙
  "辰": [4, 1, 9],     // 戊乙癸
  "巳": [2, 4, 6],     // 丙戊庚
  "午": [3, 5],        // 丁己
  "未": [5, 3, 1],     // 己丁乙
  "申": [6, 4, 8],     // 庚戊壬
  "酉": [7],           // 辛
  "戌": [4, 7, 3],     // 戊辛丁
  "亥": [8, 0],        // 壬甲
};

// ---------------------------------------------------------------------------
// Solar terms (节气) — approximate dates (month, day)
// Used to determine month stem/branch. Actual dates vary by year ±1 day.
// ---------------------------------------------------------------------------
const SOLAR_TERMS = [
  { name: "立春", m: 2, d: 4 },   // Month 1 start (寅月)
  { name: "惊蛰", m: 3, d: 6 },   // Month 2 start (卯月)
  { name: "清明", m: 4, d: 5 },   // Month 3 start (辰月)
  { name: "立夏", m: 5, d: 6 },   // Month 4 start (巳月)
  { name: "芒种", m: 6, d: 6 },   // Month 5 start (午月)
  { name: "小暑", m: 7, d: 7 },   // Month 6 start (未月)
  { name: "立秋", m: 8, d: 8 },   // Month 7 start (申月)
  { name: "白露", m: 9, d: 8 },   // Month 8 start (酉月)
  { name: "寒露", m: 10, d: 8 },  // Month 9 start (戌月)
  { name: "立冬", m: 11, d: 8 },  // Month 10 start (亥月)
  { name: "大雪", m: 12, d: 7 },  // Month 11 start (子月)
  { name: "小寒", m: 1, d: 6 },   // Month 12 start (丑月)
];

// Fixed reference: 1900-01-01 = 甲戌日 (day stem-branch index)
// Day stem index 0 (甲), day branch index 10 (戌)
const REF_DAY_STEM = 0;   // 甲
const REF_DAY_BRANCH = 10; // 戌

function daysFrom1900(year: number, month: number, day: number): number {
  // Count days from 1900-01-01
  let total = 0;
  for (let y = 1900; y < year; y++) {
    total += isLeapYearGregorian(y) ? 366 : 365;
  }
  for (let m = 1; m < month; m++) {
    total += daysInMonth(year, m);
  }
  total += day - 1;
  return total;
}

function isLeapYearGregorian(y: number): boolean {
  return (y % 4 === 0 && y % 100 !== 0) || (y % 400 === 0);
}

function daysInMonth(y: number, m: number): number {
  const d = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  if (m === 2 && isLeapYearGregorian(y)) return 29;
  return d[m - 1];
}

/** Get solar term month index (0-11, 寅=0) for a given date. */
function getSolarMonth(year: number, month: number, day: number): number {
  // Check each solar term boundary
  for (let i = SOLAR_TERMS.length - 1; i >= 0; i--) {
    const st = SOLAR_TERMS[i];
    if (month > st.m || (month === st.m && day >= st.d)) {
      return i; // 0=寅月, 1=卯月, ... 11=丑月
    }
  }
  // Before 立春: still in previous year's 丑月 (index 11)
  return 11;
}

/** Year stem-branch index (0-59) based on Chinese lunar year (changes at 立春). */
function getYearPillar(year: number, month: number, day: number): [number, number] {
  // If before 立春 (Feb 4), use previous year
  const cy = (month < 2 || (month === 2 && day < 4)) ? year - 1 : year;
  // 1984 = 甲子年 (indices 0,0)
  const baseYear = 1984;
  const offset = ((cy - baseYear) % 60 + 60) % 60;
  return [offset % 10, offset % 12];
}

/** Month stem-branch from year stem and solar month index. */
function getMonthPillar(yearStem: number, solarMonthIndex: number): [number, number] {
  // Month stem = (yearStem * 2 + solarMonthIndex) % 10
  const stem = (yearStem * 2 + solarMonthIndex) % 10;
  // Month branch = solarMonthIndex + 2 (寅=2, 卯=3, ...)
  const branch = (solarMonthIndex + 2) % 12;
  return [stem, branch];
}

/** Day stem-branch from known reference. */
function getDayPillar(year: number, month: number, day: number): [number, number] {
  const days = daysFrom1900(year, month, day);
  const stem = ((REF_DAY_STEM + days) % 10 + 10) % 10;
  const branch = ((REF_DAY_BRANCH + days) % 12 + 12) % 12;
  return [stem, branch];
}

/** Hour stem-branch from day stem and hour (五鼠遁). */
function getHourPillar(dayStem: number, hour: number): [number, number] {
  // Hour branch: 子时=23-1, 丑时=1-3, ...
  const branch = Math.floor((hour + 1) / 2) % 12;
  // 五鼠遁: hourStem = (dayStem * 2 + branch) % 10 (for 子时 branch=0)
  const stem = (dayStem * 2 + branch) % 10;
  return [stem, branch];
}

/** Compute Ten Gods (十神) — day stem vs other stems. */
function getTenGod(dayStem: number, otherStem: number): string {
  // Same element → 比肩/劫财
  const de = STEM_ELEMENTS[dayStem];
  const oe = STEM_ELEMENTS[otherStem];
  const dy = STEM_YINYANG[dayStem];
  const oy = STEM_YINYANG[otherStem];

  const FIVE_ORDER = ["木", "火", "土", "金", "水"];
  const di = FIVE_ORDER.indexOf(de);
  const oi = FIVE_ORDER.indexOf(oe);

  if (de === oe) {
    return dy === oy ? "比肩" : "劫财";
  }
  // I generate other (other produces me): 印星
  const generates = FIVE_ORDER[(di + 1) % 5];
  if (oe === generates) {
    return dy === oy ? "偏印" : "正印";
  }
  // I generate other (I produce other): 食伤
  const generated = FIVE_ORDER[(di + 4) % 5];
  if (oe === generated) {
    return dy === oy ? "食神" : "伤官";
  }
  // I control other (I conquer other): 财星
  const controls = FIVE_ORDER[(di + 2) % 5];
  if (oe === controls) {
    return dy === oy ? "偏财" : "正财";
  }
  // Other controls me: 官杀
  return dy === oy ? "七杀" : "正官";
}

// ---------------------------------------------------------------------------
// Main compute function
// ---------------------------------------------------------------------------

export function computeBazi(input: BaziInput): ChartData {
  const d = new Date(input.birthDate);
  const year = d.getFullYear();
  const month = d.getMonth() + 1;
  const day = d.getDate();
  const hour = input.birthHour;

  const [yStem, yBranch] = getYearPillar(year, month, day);
  const solarMonth = getSolarMonth(year, month, day);
  const [mStem, mBranch] = getMonthPillar(yStem, solarMonth);
  const [dStem, dBranch] = getDayPillar(year, month, day);
  const [hStem, hBranch] = getHourPillar(dStem, hour);

  // Five elements count
  const elemCount: Record<string, number> = { "木": 0, "火": 0, "土": 0, "金": 0, "水": 0 };
  const pillars = [
    { key: "year", pos: "年柱", stem: yStem, branch: yBranch },
    { key: "month", pos: "月柱", stem: mStem, branch: mBranch },
    { key: "day", pos: "日柱", stem: dStem, branch: dBranch },
    { key: "hour", pos: "时柱", stem: hStem, branch: hBranch },
  ];

  for (const p of pillars) {
    elemCount[STEM_ELEMENTS[p.stem]]++;
    elemCount[BRANCH_ELEMENTS[p.branch]]++;
  }

  // Build elements
  const elements: ChartElement[] = pillars.map((p) => {
    const stemName = STEMS[p.stem];
    const branchName = BRANCHES[p.branch];
    const tenGod = p.key === "day" ? "日主" : getTenGod(dStem, p.stem);
    const hidden = HIDDEN_STEMS[branchName]?.map((s) => STEMS[s]).join("") || "";

    return {
      key: p.key,
      name: `${stemName}${branchName}`,
      position: p.pos,
      attributes: {
        "天干": `${stemName}（${STEM_ELEMENTS[p.stem]}·${STEM_YINYANG[p.stem]}）`,
        "地支": `${branchName}（${BRANCH_ELEMENTS[p.branch]}·${BRANCH_ANIMALS[p.branch]}）`,
        "藏干": hidden,
        "十神": tenGod,
      },
    };
  });

  // Summary
  const dayName = `${STEMS[dStem]}${BRANCHES[dBranch]}`;
  const summary = `日主${dayName}（${STEM_ELEMENTS[dStem]}${STEM_YINYANG[dStem]}）· 五行：木${elemCount["木"]} 火${elemCount["火"]} 土${elemCount["土"]} 金${elemCount["金"]} 水${elemCount["水"]}`;

  return {
    type: DivinationType.Bazi,
    summary,
    elements,
    meta: {
      yearPillar: `${STEMS[yStem]}${BRANCHES[yBranch]}`,
      monthPillar: `${STEMS[mStem]}${BRANCHES[mBranch]}`,
      dayPillar: `${STEMS[dStem]}${BRANCHES[dBranch]}`,
      hourPillar: `${STEMS[hStem]}${BRANCHES[hBranch]}`,
      dayMaster: `${STEMS[dStem]}（${STEM_ELEMENTS[dStem]}）`,
      elementCounts: elemCount,
      gender: input.gender || "未设置",
    },
  };
}
