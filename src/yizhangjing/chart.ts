import { Lunar, Solar } from "lunar-javascript";
import {
  BRANCHES,
  getRepeatStarRule,
  lookupShishi,
  LUNAR_DAY_LABELS,
  LUNAR_MONTH_LABELS,
  STAR_COMBO_MATRIX,
  STAR_TABLE,
} from "./tables";
import {
  YIZHANGJING_ENGINE_VERSION,
  type YizhangjingAnnual,
  type YizhangjingBirthInput,
  type YizhangjingBranch,
  type YizhangjingChart,
  type YizhangjingDecade,
  type YizhangjingMonth,
  type YizhangjingPalace,
} from "./types";

const DANGER_MONTH_BRANCHES = new Set<YizhangjingBranch>(["申", "卯", "丑"]);

function mod12(n: number): number {
  return ((n % 12) + 12) % 12;
}

function pad2(n: number): string {
  return String(n).padStart(2, "0");
}

function resolveHourBranch(input: YizhangjingBirthInput): {
  branch: YizhangjingBranch | null;
  advanceDayForLateZi: boolean;
} {
  if (input.unknownHour) {
    return { branch: null, advanceDayForLateZi: false };
  }
  if (input.hourBranch && (BRANCHES as readonly string[]).includes(input.hourBranch)) {
    return {
      branch: input.hourBranch as YizhangjingBranch,
      advanceDayForLateZi: false,
    };
  }
  if (input.time) {
    const m = input.time.match(/^(\d{1,2}):(\d{2})/);
    if (m) {
      const hh = Number(m[1]);
      if (hh >= 0 && hh <= 23) {
        if (hh === 23) {
          return {
            branch: "子",
            advanceDayForLateZi: input.dayBoundary !== "midnight",
          };
        }
        const idx = Math.floor((hh + 1) / 2) % 12;
        return { branch: BRANCHES[idx], advanceDayForLateZi: false };
      }
    }
  }
  return { branch: null, advanceDayForLateZi: false };
}

function makePalace(
  key: YizhangjingPalace["key"],
  label: string,
  weight: number,
  traditionalDomain: string,
  modernDomain: string,
  branch: YizhangjingBranch,
  stepDetail: string,
): YizhangjingPalace {
  const meta = STAR_TABLE[branch];
  return {
    key,
    label,
    weight,
    traditionalDomain,
    modernDomain,
    branch,
    star: meta.star,
    short: meta.short,
    realm: meta.realm,
    grade: meta.grade,
    knuckle: meta.knuckle,
    stepDetail,
  };
}

/**
 * 100% 确定性达摩一掌经排盘引擎
 * 严格锁定：明代《新刻看命一掌金》(X59n1043) 七年大运体系 + 农历月日数字四宫排法（男顺女逆，含起点本位起数）
 */
export function calculateYizhangjingChart(
  input: YizhangjingBirthInput,
): YizhangjingChart {
  const { calendar, year, month, day, sex } = input;
  if (
    !Number.isInteger(year) ||
    !Number.isInteger(month) ||
    !Number.isInteger(day) ||
    year < 1901 ||
    year > 2099 ||
    month < 1 ||
    month > 12 ||
    day < 1 ||
    day > 31
  ) {
    throw Error("请填写 1901–2099 年的真实出生年、月、日。");
  }

  const { branch: hourBranch, advanceDayForLateZi } = resolveHourBranch(input);
  const unknownHour = !hourBranch;

  let solarObj: any;
  let lunarObj: any;

  if (calendar === "solar") {
    solarObj = Solar.fromYmd(year, month, day);
    if (
      solarObj.getYear() !== year ||
      solarObj.getMonth() !== month ||
      solarObj.getDay() !== day
    ) {
      throw Error("公历日期无效，请检查该月天数。");
    }
    const effectiveSolar = advanceDayForLateZi ? solarObj.next(1) : solarObj;
    lunarObj = effectiveSolar.getLunar();
  } else {
    const signedMonth = input.leap ? -month : month;
    try {
      lunarObj = Lunar.fromYmd(year, signedMonth, day);
    } catch {
      throw Error("农历日期无效（请核对闰月或大小月天数）。");
    }
    solarObj = lunarObj.getSolar();
    if (advanceDayForLateZi) {
      lunarObj = solarObj.next(1).getLunar();
    }
  }

  const lunarYear: number = lunarObj.getYear();
  const rawMonthSigned: number = lunarObj.getMonth();
  const isLeapMonth = rawMonthSigned < 0;
  const lunarMonthRaw = Math.abs(rawMonthSigned);
  const lunarDay: number = lunarObj.getDay();

  // 闰月铁律：初一至十五作前月（本月），十六及以后作下月
  const lunarMonthEffective =
    isLeapMonth && lunarDay >= 16 ? (lunarMonthRaw % 12) + 1 : lunarMonthRaw;
  const leapRuleNote = isLeapMonth
    ? lunarDay >= 16
      ? `闰${LUNAR_MONTH_LABELS[lunarMonthRaw - 1]}${LUNAR_DAY_LABELS[lunarDay] || `${lunarDay}日`}（十六及以后依例作下月：${LUNAR_MONTH_LABELS[lunarMonthEffective - 1]}）`
      : `闰${LUNAR_MONTH_LABELS[lunarMonthRaw - 1]}${LUNAR_DAY_LABELS[lunarDay] || `${lunarDay}日`}（初一至十五依例作本月：${LUNAR_MONTH_LABELS[lunarMonthEffective - 1]}）`
    : "";

  // 正月初一换年（严禁看立春）
  const yearIdx = mod12(lunarYear - 4);
  const yearBranch = BRANCHES[yearIdx];
  const lunarYearGanzhi: string = lunarObj.getYearInGanZhi();

  const dir = sex === "male" ? 1 : -1;
  const dirText = sex === "male" ? "顺数" : "逆数";

  // 四宫起数（含起点本位算第 1 位，数第 N 位移 N-1 格）
  const monthIdx = mod12(yearIdx + dir * (lunarMonthEffective - 1));
  const monthBranch = BRANCHES[monthIdx];

  const dayIdx = mod12(monthIdx + dir * (lunarDay - 1));
  const dayBranch = BRANCHES[dayIdx];
  const dayReduced = ((lunarDay - 1) % 12) + 1;

  const palaces: YizhangjingPalace[] = [
    makePalace(
      "year",
      "年宫",
      10,
      "祖业根基 · 早年底色",
      "底层基因、原生安全感与文化认同",
      yearBranch,
      `农历${lunarYearGanzhi}年，年支「${yearBranch}」直接落宫 → ${yearBranch}·${STAR_TABLE[yearBranch].short}`,
    ),
    makePalace(
      "month",
      "月宫",
      15,
      "父母早年 · 处事手段",
      "日常执行节奏与平级协作习惯",
      monthBranch,
      `从年宫「${yearBranch}」起正月，${dirText} ${lunarMonthEffective} 位（移 ${lunarMonthEffective - 1} 格）→ ${monthBranch}·${STAR_TABLE[monthBranch].short}`,
    ),
    makePalace(
      "day",
      "日宫",
      25,
      "夫妻中年 · 外显作风",
      "对外社交面具、沟通风格与亲密关系",
      dayBranch,
      `从月宫「${monthBranch}」起初一，${dirText} ${lunarDay} 位${lunarDay > 12 ? `（满12回本位，速算取 ${dayReduced} 位）` : ""} → ${dayBranch}·${STAR_TABLE[dayBranch].short}`,
    ),
  ];

  let hourIdx = -1;
  if (hourBranch) {
    const hOrder = BRANCHES.indexOf(hourBranch); // 子=0..亥=11
    hourIdx = mod12(dayIdx + dir * hOrder);
    const hPalaceBranch = BRANCHES[hourIdx];
    palaces.push(
      makePalace(
        "hour",
        "时宫",
        50,
        "子女晚年 · 终身归宿",
        "核心本命动机、高压终极拍板与托底格局",
        hPalaceBranch,
        `从日宫「${dayBranch}」起子时，${hourBranch}时为第 ${hOrder + 1} 位，${dirText} ${hOrder + 1} 位 → ${hPalaceBranch}·${STAR_TABLE[hPalaceBranch].short}`,
      ),
    );
  }

  const natalBranches = palaces.map((p) => p.branch);

  // 原局重星统计
  const branchCount = new Map<YizhangjingBranch, string[]>();
  for (const p of palaces) {
    const arr = branchCount.get(p.branch) ?? [];
    arr.push(p.label);
    branchCount.set(p.branch, arr);
  }
  const natalRepeatStars = [...branchCount.entries()]
    .filter(([, arr]) => arr.length >= 2)
    .map(([b, arr]) => ({
      branch: b,
      short: STAR_TABLE[b].short,
      count: arr.length,
      palaces: arr,
      classicRule: getRepeatStarRule(b, arr.length, sex),
    }));

  // 七年大运（1–84 虚岁，12步）：时前一位起第 1 运，男顺女逆
  const decades: YizhangjingDecade[] = [];
  if (hourIdx >= 0) {
    for (let step = 1; step <= 12; step++) {
      const startAge = (step - 1) * 7 + 1;
      const endAge = step * 7;
      const dIdx = mod12(hourIdx + dir * step);
      const dBranch = BRANCHES[dIdx];
      const meta = STAR_TABLE[dBranch];
      const hitPalaces = branchCount.get(dBranch) ?? [];
      const repeatsNatal = hitPalaces.length > 0;
      const repeatCountAfter = hitPalaces.length + 1;
      decades.push({
        step,
        startAge,
        endAge,
        startYear: lunarYear + startAge - 1,
        endYear: lunarYear + endAge - 1,
        branch: dBranch,
        star: meta.star,
        short: meta.short,
        realm: meta.realm,
        repeatsNatal,
        repeatPalaces: hitPalaces,
        repeatCountAfter,
        repeatNote: repeatsNatal
          ? `踩中原局${hitPalaces.join("、")}（行运逢重）· ${getRepeatStarRule(dBranch, repeatCountAfter, sex)}`
          : "",
      });
    }
  }

  const solarDate = `${solarObj.getYear()}-${pad2(solarObj.getMonth())}-${pad2(solarObj.getDay())}`;
  const lunarDate = `农历${lunarYearGanzhi}年(${lunarYear}) ${isLeapMonth ? "闰" : ""}${LUNAR_MONTH_LABELS[lunarMonthRaw - 1]}${LUNAR_DAY_LABELS[lunarDay] || `${lunarDay}日`}${hourBranch ? ` ${hourBranch}时` : "（时辰未知）"}`;

  return {
    engineVersion: YIZHANGJING_ENGINE_VERSION,
    input: { ...input, unknownHour },
    sexLabel: sex === "male" ? "男命" : "女命",
    direction: sex === "male" ? "forward" : "backward",
    directionLabel: sex === "male" ? "男顺行" : "女逆行",
    solarDate,
    lunarDate,
    lunarYear,
    lunarYearGanzhi,
    lunarYearBranch: yearBranch,
    lunarMonthRaw,
    lunarMonthEffective,
    isLeapMonth,
    leapRuleNote,
    lunarDay,
    hourBranch,
    unknownHour,
    palaces,
    natalBranches,
    natalRepeatStars,
    shishi: lookupShishi(yearBranch, lunarMonthEffective),
    decades,
  };
}

export function currentYizhangjingYear(): number {
  const bj = new Date(Date.now() + 8 * 3600_000);
  return bj.getUTCFullYear();
}

/** 计算指定年份的 12 个流月（月建）：从流年落宫起正月，男顺女逆 */
export function calculateYizhangjingMonths(
  chart: YizhangjingChart,
  yearBranch: YizhangjingBranch,
): YizhangjingMonth[] {
  const dir = chart.direction === "forward" ? 1 : -1;
  const startIdx = BRANCHES.indexOf(yearBranch);
  const natalSet = new Set(chart.natalBranches);
  const out: YizhangjingMonth[] = [];

  for (let m = 1; m <= 12; m++) {
    const b = BRANCHES[mod12(startIdx + dir * (m - 1))];
    const meta = STAR_TABLE[b];
    const isDangerStar = DANGER_MONTH_BRANCHES.has(b);
    const repeatsNatal = natalSet.has(b);
    let alertTag = "平稳";
    if (isDangerStar && repeatsNatal) alertTag = "高危重犯";
    else if (isDangerStar) alertTag = "孤破厄避坑";
    else if (repeatsNatal) alertTag = "重犯原局";
    else if (meta.isRescue) alertTag = "吉星护持";

    out.push({
      lunarMonth: m,
      label: LUNAR_MONTH_LABELS[m - 1],
      branch: b,
      star: meta.star,
      short: meta.short,
      realm: meta.realm,
      isDangerStar,
      repeatsNatal,
      alertTag,
    });
  }
  return out;
}

/** 计算指定公历年份的确定性流年推演（含大运×流年组合、重犯与流月避坑） */
export function calculateYizhangjingAnnual(
  chart: YizhangjingChart,
  targetYear: number,
): YizhangjingAnnual | null {
  if (chart.unknownHour || chart.palaces.length < 4) return null;
  const age = targetYear - chart.lunarYear + 1;
  if (age < 1) return null;

  const dir = chart.direction === "forward" ? 1 : -1;
  const hourBranchIdx = BRANCHES.indexOf(chart.palaces[3].branch);
  const decadeStep = Math.ceil(age / 7);
  const decadeStartAge = (decadeStep - 1) * 7 + 1;
  const decadeBranchIdx = mod12(hourBranchIdx + dir * decadeStep);
  const decadeBranch = BRANCHES[decadeBranchIdx];
  const offset = age - decadeStartAge; // 0..6
  const yearBranchIdx = mod12(decadeBranchIdx + dir * offset);
  const yearBranch = BRANCHES[yearBranchIdx];

  const meta = STAR_TABLE[yearBranch];
  const decadeMeta = STAR_TABLE[decadeBranch];

  const repeatPalaces = chart.palaces
    .filter((p) => p.branch === yearBranch)
    .map((p) => p.label);
  const repeatsNatal = repeatPalaces.length > 0;
  const isTripleStack = repeatsNatal && decadeBranch === yearBranch;

  // 大运 × 流年组合定性
  const decCombo = STAR_COMBO_MATRIX[decadeBranch];
  const yrCombo = STAR_COMBO_MATRIX[yearBranch];
  let comboNature: "favorable" | "unfavorable" | "neutral" = "neutral";
  const comboParts: string[] = [];

  if (decadeBranch === yearBranch) {
    comboParts.push(`运年同气起步（${decadeMeta.short}伏吟）`);
  } else {
    const decFav = decCombo.favorable.includes(yearBranch);
    const decUnfav = decCombo.unfavorable.includes(yearBranch);
    const yrFav = yrCombo.favorable.includes(decadeBranch);
    const yrUnfav = yrCombo.unfavorable.includes(decadeBranch);
    if ((decFav || yrFav) && !decUnfav && !yrUnfav) {
      comboNature = "favorable";
      comboParts.push(`${decadeMeta.short}×${meta.short}喜配相助`);
    } else if ((decUnfav || yrUnfav) && !decFav && !yrFav) {
      comboNature = "unfavorable";
      comboParts.push(`${decadeMeta.short}×${meta.short}忌配冲克`);
    } else if ((decFav || yrFav) && (decUnfav || yrUnfav)) {
      comboNature = "neutral";
      comboParts.push(`${decadeMeta.short}×${meta.short}喜忌互见`);
    } else {
      comboParts.push(`${decadeMeta.short}为舞台×${meta.short}为发力点`);
    }
  }

  // 检查流年+大运+原局触发的硬核组合警报
  const triggeredRules: string[] = [];
  const activeSet = new Set<YizhangjingBranch>([
    ...chart.natalBranches,
    decadeBranch,
    yearBranch,
  ]);
  const pairHit = (a: YizhangjingBranch, b: YizhangjingBranch) =>
    (yearBranch === a && (decadeBranch === b || chart.natalBranches.includes(b))) ||
    (yearBranch === b && (decadeBranch === a || chart.natalBranches.includes(a)));

  if (isTripleStack) {
    triggeredRules.push(`三重${meta.short}叠见（原局+大运+流年三同宫，最高级别转折预警）`);
  } else if (repeatsNatal) {
    triggeredRules.push(`行运逢两重：踩中原局${repeatPalaces.join("、")}（命限大晦·压力/转折年）`);
  }
  if (pairHit("戌", "辰")) triggeredRules.push("艺若逢奸：防贪多分散与合作反噬");
  if (pairHit("寅", "申")) triggeredRules.push("权若见孤：防上下级/亲近关系硬摩擦");
  if (pairHit("卯", "巳")) triggeredRules.push("破若逢文：防精密计划/文书契约突发折损");
  if (pairHit("酉", "丑")) triggeredRules.push("刃若见厄：防硬扛导致身心受损或资金卡壳");
  if (pairHit("子", "未") && (repeatsNatal || decadeBranch === "未")) {
    triggeredRules.push("贵驿相逢：体面荣显但奔波操心极重");
  }
  if (
    yearBranch === "亥" &&
    chart.natalBranches.filter((b) => b === "申").length + (decadeBranch === "申" ? 1 : 0) >= 2
  ) {
    triggeredRules.push("二孤克寿：防人情是非损老本");
  }

  const rescueActive = chart.palaces.some((p) => STAR_TABLE[p.branch].isRescue);
  const months = calculateYizhangjingMonths(chart, yearBranch);
  const dangerMonths = months
    .filter((m) => m.isDangerStar)
    .map((m) => ({ lunarMonth: m.lunarMonth, label: m.label, short: m.short }));

  return {
    year: targetYear,
    age,
    decadeStep,
    decadeBranch,
    decadeStar: decadeMeta.short,
    branch: yearBranch,
    star: meta.star,
    short: meta.short,
    realm: meta.realm,
    isDecadeStart: offset === 0,
    repeatsNatal,
    repeatPalaces,
    isTripleStack,
    comboNature,
    comboSummary: comboParts.join("；"),
    triggeredRules,
    rescueActive,
    dangerMonths,
  };
}

export function calculateYizhangjingAnnualRange(
  chart: YizhangjingChart,
  startYear: number,
  endYear: number,
): YizhangjingAnnual[] {
  const out: YizhangjingAnnual[] = [];
  for (let y = startYear; y <= endYear; y++) {
    const a = calculateYizhangjingAnnual(chart, y);
    if (a) out.push(a);
  }
  return out;
}
