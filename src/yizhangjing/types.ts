import type { BirthInput } from "../bazi/types";

export const YIZHANGJING_ENGINE_VERSION = "yizhangjing-engine/1.0.0";
export const YIZHANGJING_NARRATIVE_PROTOCOL = "yizhangjing-grounded-reading/1.0.0";

export type YizhangjingBranch =
  | "子" | "丑" | "寅" | "卯" | "辰" | "巳"
  | "午" | "未" | "申" | "酉" | "戌" | "亥";

export type YizhangjingRealm =
  | "佛道" | "鬼道" | "人道" | "畜道" | "修罗道" | "仙道";

export type YizhangjingStarName =
  | "天贵星" | "天厄星" | "天权星" | "天破星" | "天奸星" | "天文星"
  | "天福星" | "天驿星" | "天孤星" | "天刃星" | "天艺星" | "天寿星";

export type YizhangjingStarShort =
  | "天贵" | "天厄" | "天权" | "天破" | "天奸" | "天文"
  | "天福" | "天驿" | "天孤" | "天刃" | "天艺" | "天寿";

export type YizhangjingPalaceKey = "year" | "month" | "day" | "hour";

export type YizhangjingRolePool =
  | "战略与品牌池"
  | "攻坚与执行池"
  | "风控与运营池"
  | "资源与破局池";

export type YizhangjingStarMeta = {
  index: number;
  branch: YizhangjingBranch;
  zodiac: string;
  star: YizhangjingStarName;
  short: YizhangjingStarShort;
  realm: YizhangjingRealm;
  grade: "上品" | "中品" | "下品";
  isRescue: boolean;
  isSocial: boolean;
  isDetailOrEdge: boolean;
  knuckle: string;
  timeRange: string;
  rolePool: YizhangjingRolePool;
  keywords: string[];
  strengths: string;
  blindspot: string;
  roles: string;
  poem: string;
  classicNote: string;
};

export type YizhangjingPalace = {
  key: YizhangjingPalaceKey;
  label: string;
  weight: number; // 10, 15, 25, 50
  traditionalDomain: string;
  modernDomain: string;
  branch: YizhangjingBranch;
  star: YizhangjingStarName;
  short: YizhangjingStarShort;
  realm: YizhangjingRealm;
  grade: "上品" | "中品" | "下品";
  knuckle: string;
  stepDetail: string;
};

export type YizhangjingDecade = {
  step: number; // 1..12
  startAge: number; // 虚岁 1, 8, 15...
  endAge: number; // 虚岁 7, 14, 21...
  startYear: number; // 对应公历年
  endYear: number;
  branch: YizhangjingBranch;
  star: YizhangjingStarName;
  short: YizhangjingStarShort;
  realm: YizhangjingRealm;
  repeatsNatal: boolean;
  repeatPalaces: string[];
  repeatCountAfter: number; // 原局出现次数 + 1
  repeatNote: string;
};

export type YizhangjingMonth = {
  lunarMonth: number; // 1..12
  label: string; // 正月..十二月
  branch: YizhangjingBranch;
  star: YizhangjingStarName;
  short: YizhangjingStarShort;
  realm: YizhangjingRealm;
  isDangerStar: boolean; // 孤/破/厄
  repeatsNatal: boolean;
  alertTag: string;
};

export type YizhangjingAnnual = {
  year: number;
  age: number; // 虚岁
  decadeStep: number;
  decadeBranch: YizhangjingBranch;
  decadeStar: YizhangjingStarShort;
  branch: YizhangjingBranch;
  star: YizhangjingStarName;
  short: YizhangjingStarShort;
  realm: YizhangjingRealm;
  isDecadeStart: boolean; // 运年同气起步年
  repeatsNatal: boolean;
  repeatPalaces: string[];
  isTripleStack: boolean; // 原局+大运+流年三同宫
  comboNature: "favorable" | "unfavorable" | "neutral";
  comboSummary: string;
  triggeredRules: string[];
  rescueActive: boolean;
  dangerMonths: { lunarMonth: number; label: string; short: YizhangjingStarShort }[];
};

export type YizhangjingBirthInput = BirthInput & {
  unknownHour?: boolean;
};

export type YizhangjingChart = {
  engineVersion: string;
  input: YizhangjingBirthInput;
  sexLabel: "男命" | "女命";
  direction: "forward" | "backward";
  directionLabel: "男顺行" | "女逆行";
  solarDate: string;
  lunarDate: string;
  lunarYear: number;
  lunarYearGanzhi: string;
  lunarYearBranch: YizhangjingBranch;
  lunarMonthRaw: number;
  lunarMonthEffective: number;
  isLeapMonth: boolean;
  leapRuleNote: string;
  lunarDay: number;
  hourBranch: YizhangjingBranch | null;
  unknownHour: boolean;
  palaces: YizhangjingPalace[]; // 4 palaces (or 3 if unknownHour)
  natalBranches: YizhangjingBranch[];
  natalRepeatStars: {
    branch: YizhangjingBranch;
    short: YizhangjingStarShort;
    count: number;
    palaces: string[];
    classicRule: string;
  }[];
  shishi: string[]; // 十识（选僧图）
  decades: YizhangjingDecade[]; // 12 steps (1..84 虚岁), empty if unknownHour
};

export type YizhangjingReasoning = {
  realmDistribution: { realm: YizhangjingRealm; count: number; palaces: string[] }[];
  rescueStars: { palace: string; short: YizhangjingStarShort; isHourPalace: boolean }[];
  hasHourRescue: boolean;
  triggeredZonglunRules: { id: string; title: string; classic: string; meaning: string }[];
  rolePoolSummary: {
    pools: { pool: YizhangjingRolePool; stars: string[] }[];
    isHollowChart: boolean; // 空心盘（全吉星缺丑/卯/酉）
    isHighPressureChart: boolean; // 高压盘（权刃破齐聚）
    isZeroSocialChart: boolean; // 全盘零社交星
    patternTags: string[];
    calibrationWarnings: string[];
  };
  currentYear: number;
  currentAge: number;
  currentDecade: YizhangjingDecade | null;
  pastDecade: YizhangjingDecade | null;
  nextDecade: YizhangjingDecade | null;
  elevenYearWindow: YizhangjingAnnual[]; // 过去5年 + 今年 + 未来5年 = 11年
  twentyOneYearWindow: YizhangjingAnnual[]; // 过去10年 + 今年 + 未来10年 = 21年
  currentYearMonths: YizhangjingMonth[];
  nextYearMonths: YizhangjingMonth[];
};

export type YizhangjingReadingScope =
  | "overview"
  | "timeline21"
  | "bundle"
  | "annual"
  | "question";

export type YizhangjingReadingSection = {
  domain: string;
  title: string;
  tendency: "support" | "pressure" | "change" | "mixed";
  summary: string;
  reasoning: string;
  advice: string;
};

export type YizhangjingDecadeGrade = {
  step: number;
  ageRange: string;
  yearRange: string;
  star: string;
  grade: "A+" | "A" | "B" | "C";
  label: string;
  repeatsNatal: boolean;
  verdict: string;
};

export type YizhangjingAnnualHighlight = {
  year: number;
  age: number;
  period: "past" | "current" | "future";
  decadeStar: string;
  yearStar: string;
  level: "best" | "good" | "mixed" | "pressure" | "danger";
  tag: string;
  isRepeat: boolean;
  summary: string;
  advice: string;
};

export type YizhangjingMonthHighlight = {
  lunarMonth: number;
  label: string;
  star: string;
  level: "good" | "steady" | "caution" | "danger";
  note: string;
};

export type YizhangjingReading = {
  protocol: string;
  scope: YizhangjingReadingScope;
  headline: string;
  verdict: string;
  palacePortrait: {
    yearNote: string;
    monthNote: string;
    dayNote: string;
    hourNote: string;
    contrastNote: string;
  };
  sections: YizhangjingReadingSection[];
  decadeGrades: YizhangjingDecadeGrade[];
  elevenYearTimeline: YizhangjingAnnualHighlight[];
  monthlyHighlights: YizhangjingMonthHighlight[];
  actionList: string[];
  closingMotto: string;
};
