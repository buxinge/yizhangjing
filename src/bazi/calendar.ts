import { BEIJING_OFFSET_MS, makeBirthClock, requireBirthInstant } from "./birth-clock";
import { Solar, Lunar, LunarUtil, LunarYear } from "lunar-javascript";
import {
  ENGINE_VERSION,
  type BirthInput,
  type Pillar,
  type Relation,
  type Chart,
  type Luck,
} from "./types";
export const STEMS = [..."甲乙丙丁戊己庚辛壬癸"],
  BRANCHES = [..."子丑寅卯辰巳午未申酉戌亥"];
export const ELEMENTS = ["木", "火", "土", "金", "水"];
export const stemElement = (s: string) => Math.floor(STEMS.indexOf(s) / 2);
export const branchElement: Record<string, number> = {
  子: 4,
  丑: 2,
  寅: 0,
  卯: 0,
  辰: 2,
  巳: 1,
  午: 1,
  未: 2,
  申: 3,
  酉: 3,
  戌: 2,
  亥: 4,
};
export function tenGod(day: string, other: string) {
  const d = STEMS.indexOf(day),
    o = STEMS.indexOf(other);
  if (d < 0 || o < 0) throw Error("天干无效");
  const r = (stemElement(other) - stemElement(day) + 5) % 5,
    same = d % 2 === o % 2;
  return r === 0
    ? same
      ? "比肩"
      : "劫财"
    : r === 1
      ? same
        ? "食神"
        : "伤官"
      : r === 2
        ? same
          ? "偏财"
          : "正财"
        : r === 3
          ? same
            ? "七杀"
            : "正官"
          : same
            ? "偏印"
            : "正印";
}
const combos = ["甲己", "乙庚", "丙辛", "丁壬", "戊癸"],
  six = ["子丑", "寅亥", "卯戌", "辰酉", "巳申", "午未"],
  clash = ["子午", "丑未", "寅申", "卯酉", "辰戌", "巳亥"],
  harm = ["子未", "丑午", "寅巳", "卯辰", "申亥", "酉戌"],
  breaks = ["子酉", "卯午", "辰丑", "未戌", "寅亥", "巳申"];
const pair = (a: string, b: string, list: string[]) =>
  a !== b && list.some((p) => p.includes(a) && p.includes(b));
export function relations(
  nodes: { id: string; stem: string; branch: string }[],
): Relation[] {
  const out: Relation[] = [];
  const add = (
    kind: string,
    a: (typeof nodes)[0],
    b: (typeof nodes)[0],
    characters: string,
    detail: string,
  ) =>
    out.push({
      id: `${a.id}:${b.id}:${kind}`,
      kind,
      from: a.id,
      to: b.id,
      characters:
        kind === "冲"
          ? clash.find(
              (p) => p.includes(characters[0]) && p.includes(characters[1]),
            ) || characters
          : characters,
      detail,
      effective: false,
    });
  for (let i = 0; i < nodes.length; i++)
    for (let j = i + 1; j < nodes.length; j++) {
      const a = nodes[i],
        b = nodes[j];
      if (pair(a.stem, b.stem, combos))
        add(
          "干合",
          a,
          b,
          a.stem + b.stem,
          "有五合关系；化气、合去和合绊须另审，未自动判化。",
        );
      if (pair(a.branch, b.branch, six))
        add(
          "合",
          a,
          b,
          a.branch + b.branch,
          "六合关系存在，不等于归属、合化或得财。",
        );
      if (pair(a.branch, b.branch, clash))
        add(
          "冲",
          a,
          b,
          a.branch + b.branch,
          "六冲关系存在；吉凶由所冲之物与格局决定。",
        );
      if (pair(a.branch, b.branch, harm))
        add(
          "穿",
          a,
          b,
          a.branch + b.branch,
          "六害，盲派常称穿；具体损益与传承规则待核。",
        );
      if (pair(a.branch, b.branch, breaks))
        add("破", a, b, a.branch + b.branch, "六破关系，仅作结构记录。");
      if (pair(a.branch, b.branch, ["子卯"]))
        add("刑", a, b, a.branch + b.branch, "子卯刑，不据此直接断事。");
      if (a.branch === b.branch && "辰午酉亥".includes(a.branch))
        add("自刑", a, b, a.branch + b.branch, "自刑候选，刑之成立条件另审。");
    }
  for (const group of ["寅巳申", "丑戌未"])
    if ([...group].every((b) => nodes.some((n) => n.branch === b))) {
      const ns = nodes.filter((n) => group.includes(n.branch));
      add(
        "三刑",
        ns[0],
        ns[ns.length - 1],
        group,
        "三字齐全；效应须审位置与制化。",
      );
    }
  for (const group of ["申子辰", "亥卯未", "寅午戌", "巳酉丑"])
    if ([...group].every((b) => nodes.some((n) => n.branch === b))) {
      const ns = nodes.filter((n) => group.includes(n.branch));
      add(
        "三合候选",
        ns[0],
        ns[ns.length - 1],
        group,
        "三字齐全，不自动按化局改写五行。",
      );
    }
  return out;
}
const stamp = (s: any) => s.toYmdHms();
const serial = (s: string) => Date.parse(s.replace(" ", "T") + "Z");
function fromSerial(ms: number) {
  const d = new Date(ms);
  return Solar.fromYmdHms(
    d.getUTCFullYear(), d.getUTCMonth() + 1, d.getUTCDate(),
    d.getUTCHours(), d.getUTCMinutes(), d.getUTCSeconds(),
  );
}
function shift(s: any, seconds: number) {
  return Solar.fromJulianDay(s.getJulianDay() + seconds / 86400);
}
function eot(s: any) {
  const day = s.subtract(Solar.fromYmd(s.getYear(), 1, 1)) + 1,
    b = (2 * Math.PI * (day - 81)) / 364;
  return 9.87 * Math.sin(2 * b) - 7.53 * Math.cos(b) - 1.5 * Math.sin(b);
}
const DISHI_STAGES=["长生","沐浴","冠带","临官","帝旺","衰","病","死","墓","绝","胎","养"];
const DISHI_START:Record<string,number>={甲:11,丙:2,戊:2,庚:5,壬:8,乙:6,丁:9,己:9,辛:0,癸:3};
function diShiOf(dayStem:string,branchIdx:number){const yang="甲丙戊庚壬".includes(dayStem);const start=DISHI_START[dayStem];const step=yang?(branchIdx-start+12)%12:(start-branchIdx+12)%12;return DISHI_STAGES[step];}
function readPillars(s: any, civil: any, input: BirthInput) {
  const physical = s.getLunar().getEightChar();
  physical.setSect(input.dayBoundary === "zi23" ? 1 : 2);
  const correction =
    input.timeMode === "trueSolar" ? 4 * (input.longitude! - 120) + eot(s) : 0;
  const corrected = input.timeMode === "civil" ? civil : shift(s, Math.round(correction * 60));
  const clock = corrected.getLunar().getEightChar();
  clock.setSect(input.dayBoundary === "zi23" ? 1 : 2);
  const day = clock.getDay(),
    hourIndex = Math.floor((corrected.getHour() + 1) / 2) % 12;
  const hour =
    STEMS[((STEMS.indexOf(day[0]) % 5) * 2 + hourIndex) % 10] +
    BRANCHES[hourIndex];
  const values = [physical.getYear(), physical.getMonth(), day, hour],
    labels = ["年柱", "月柱", "日柱", "时柱"];
  const ps: Pillar[] = values.map((gz: string, i: number) => {
    const stem = gz[0],
      branch = gz[1],
      hs = LunarUtil.ZHI_HIDE_GAN[branch] as string[];
    return {
      id: ["year", "month", "day", "hour"][i],
      label: labels[i],
      ganzhi: gz,
      stem,
      branch,
      god: i === 2 ? "日主" : tenGod(day[0], stem),
      hidden: hs.map((stem) => ({ stem, god: tenGod(day[0], stem) })),
      stage: diShiOf(day[0], BRANCHES.indexOf(branch)),
      void: LunarUtil.getXunKong(gz),
    };
  });
  return { pillars: ps, correction, corrected: stamp(corrected) };
}
export function calculateChart(raw: BirthInput): Chart {
  const input = { ...raw };
  if (
    !["solar", "lunar"].includes(input.calendar) ||
    !["male", "female"].includes(input.sex) ||
    !["beijing", "civil", "trueSolar"].includes(input.timeMode) ||
    !["zi23", "midnight"].includes(input.dayBoundary)
  )
    throw Error("历法、性别或排盘口径无效。");
  if (
    !Number.isInteger(input.year) ||
    input.year < 1901 ||
    input.year > 2099 ||
    !Number.isInteger(input.month) ||
    input.month < 1 ||
    input.month > 12 ||
    !Number.isInteger(input.day) ||
    input.day < 1 ||
    input.day > 31
  )
    throw Error("支持1901—2099年的真实日期。");
  if (input.leap !== undefined && typeof input.leap !== "boolean")
    throw Error("闰月标记无效。");
  if (input.calendar === "solar" && input.leap)
    throw Error("公历没有农历闰月。");
  if (
    input.place !== undefined &&
    (typeof input.place !== "string" || input.place.length > 100)
  )
    throw Error("出生地请控制在100字内。");
  if (
    input.timeMode === "trueSolar" &&
    (!Number.isFinite(input.longitude) ||
      input.longitude! < -180 ||
      input.longitude! > 180)
  )
    throw Error("真太阳时需填写有效经度（-180至180）。");
  if (input.repeatedClock !== undefined &&
      (!input.birthTimeZone || !["earlier", "later"].includes(input.repeatedClock)))
    throw Error("重复钟点须先选择出生时区，再选择第一次或第二次。");
  let day: any;
  if (input.calendar === "lunar") {
    const m = input.leap ? -input.month : input.month,
      lm = LunarYear.fromYear(input.year).getMonth(m);
    if (!lm || input.day > lm.getDayCount())
      throw Error("该农历月份、闰月或日期不存在。");
    day = Lunar.fromYmd(input.year, m, input.day).getSolar();
  } else {
    const d = new Date(Date.UTC(input.year, input.month - 1, input.day));
    if (d.getUTCMonth() !== input.month - 1 || d.getUTCDate() !== input.day)
      throw Error("公历日期不存在。");
    day = Solar.fromYmd(input.year, input.month, input.day);
  }
  let intervals: [number, number][];
  let precise = false;
  if (input.time !== undefined && input.time !== "") {
    if (!/^([01]\d|2[0-3]):[0-5]\d(?::[0-5]\d)?$/.test(input.time))
      throw Error("具体时间格式为HH:mm或HH:mm:ss。");
    const t = input.time.split(":").map(Number),
      sec = t[0] * 3600 + t[1] * 60 + (t[2] || 0);
    intervals = [[sec, sec]];
    precise = true;
  } else {
    const n = BRANCHES.indexOf(input.hourBranch || "");
    if (n < 0) throw Error("请提供具体时间或一个时辰。");
    intervals =
      n === 0
        ? [
            [0, 3599],
            [82800, 86399],
          ]
        : [[(n * 2 - 1) * 3600, (n * 2 + 1) * 3600 - 1]];
  }
  const wallStart = serial(stamp(day));
  const birthClock = makeBirthClock(input.birthTimeZone, wallStart);
  const now = Date.now();
  const instants = new Set<number>();
  let hasGap = false, hasFold = false, clippedFuture = false;
  function addWall(seconds: number) {
    const candidates = birthClock.candidates(wallStart + seconds * 1000);
    if (candidates.length === 0) { hasGap = true; return; }
    if (candidates.length > 1) hasFold = true;
    const selected = input.repeatedClock
      ? [requireBirthInstant(candidates, input.repeatedClock)] : candidates;
    for (const instant of selected) instants.add(instant);
  }
  const centerSec = Math.floor((intervals[0][0] + intervals[0][1]) / 2);
  let centerInstant: number;
  if (precise) {
    const candidates = birthClock.candidates(wallStart + centerSec * 1000);
    hasFold = candidates.length > 1;
    centerInstant = requireBirthInstant(candidates, input.repeatedClock);
    if (centerInstant > now) throw Error("出生时间不能晚于当前时间。");
    instants.add(centerInstant);
  } else {
    for (const [a,b] of intervals) {
      addWall(a); addWall(b);
      for (let second = a; second < b; second += 60) addWall(second);
    }
    addWall(centerSec);
    if (instants.size === 0)
      throw Error("该日期或时辰在出生地时区中不存在，请核对日期和钟点。");
    // Sample either side of each physical solar-term boundary to retain exact year/month transitions.
    const preliminary = [...instants].sort((a,b) => a-b);
    const firstPhysical = fromSerial(preliminary[0] + BEIJING_OFFSET_MS);
    const lastPhysical = fromSerial(preliminary.at(-1)! + BEIJING_OFFSET_MS);
    for (const physical of [firstPhysical, lastPhysical]) {
      for (const term of Object.values(physical.getLunar().getJieQiTable()) as any[]) {
        const termInstant = serial(stamp(term)) - BEIJING_OFFSET_MS;
        for (const instant of [termInstant - 1000, termInstant]) {
          const wall = birthClock.toWall(instant);
          const seconds = (wall - wallStart) / 1000;
          if (!intervals.some(([a,b]) => seconds >= a && seconds <= b)) continue;
          const candidates = birthClock.candidates(wall);
          if (candidates.length > 1 && input.repeatedClock &&
              requireBirthInstant(candidates, input.repeatedClock) !== instant) continue;
          instants.add(instant);
        }
      }
    }
    const ordered = [...instants].sort((a,b) => a-b);
    for (const instant of ordered) {
      if (instant > now) {
        clippedFuture = true;
        instants.delete(instant);
      }
    }
    if (instants.size === 0) throw Error("出生时间不能晚于当前时间。");
    centerInstant = [...instants].sort((a,b) => {
      const midpoint = wallStart + centerSec * 1000;
      return Math.abs(birthClock.toWall(a) - midpoint) -
        Math.abs(birthClock.toWall(b) - midpoint) || a-b;
    })[0];
  }
  const samples = [...instants].sort((a,b) => a-b);
  const first = fromSerial(samples[0] + BEIJING_OFFSET_MS);
  const last = fromSerial(samples.at(-1)! + BEIJING_OFFSET_MS);
  const unique = new Map<string, { at: string; pillars: Pillar[] }>();
  const starts: string[] = [],
    ages: number[] = [],
    directions = new Set<boolean>(),
    cycleGroups = new Map<
      string,
      Map<number, { ganzhi: string; start: string[]; end: string[] }>
    >();
  for (const instant of samples) {
    const s = fromSerial(instant + BEIJING_OFFSET_MS);
    const civil = fromSerial(birthClock.toWall(instant));
    const p = readPillars(s, civil, input).pillars,
      key = p.map((x) => x.ganzhi).join(" ");
    if (!unique.has(key)) unique.set(key, { at: stamp(s), pillars: p });
    const yun = s
        .getLunar()
        .getEightChar()
        .getYun(input.sex === "male" ? 1 : 0, 2),
      start = yun.getStartSolar();
    directions.add(yun.isForward());
    starts.push(stamp(start));
    ages.push(
      yun.getStartYear() +
        yun.getStartMonth() / 12 +
        yun.getStartDay() / 360 +
        yun.getStartHour() / 8640,
    );
    for (const d of yun.getDaYun(22).slice(1)) {
      const g = d.getGanZhi();
      if (!cycleGroups.has(g)) cycleGroups.set(g, new Map());
      const idx = d.getIndex(),
        map = cycleGroups.get(g)!;
      if (!map.has(idx)) map.set(idx, { ganzhi: g, start: [], end: [] });
      map.get(idx)!.start.push(stamp(start.nextYear((idx - 1) * 10)));
      map.get(idx)!.end.push(stamp(start.nextYear(idx * 10)));
    }
  }
  const range = (a: string[]) =>
    [...a].sort().filter((_, i, arr) => i === 0 || i === arr.length - 1);
  starts.sort();
  const primary = readPillars(
      fromSerial(centerInstant + BEIJING_OFFSET_MS),
      fromSerial(birthClock.toWall(centerInstant)),
      input,
    ),
    variants = [...unique.values()];
  const warnings: string[] = [];
  if (birthClock.timeZone)
    warnings.push("已按出生地历史时区换算物理北京时间。年/月节界及起运用固定 UTC+08:00 表示；仅日柱、时柱按所选钟表口径。");
  if (hasGap) warnings.push("出生时辰覆盖当地时钟跳跃，已排除不存在的钟点。");
  if (hasFold) warnings.push(input.repeatedClock
    ? (input.repeatedClock === "earlier" ? "重复钟点采用第一次。" : "重复钟点采用第二次。")
    : "出生时辰覆盖当地时钟回拨，范围包含两次出现的钟点。");
  if (clippedFuture) warnings.push("出生时辰的未来部分已排除。");
  if (!precise)
    warnings.push(
      "仅知时辰：起运显示出生区间对应的范围，四柱以区间中点展示，不能认作精确交运日。",
    );
  if (input.hourBranch === "子" && !precise)
    warnings.push("子时包含当日00点段和23点段，日期归属请补充钟点确认。");
  if (variants.length > 1)
    warnings.push(
      "出生区间跨换年、换月、换日或时辰边界，存在多盘；暂停单盘吉凶推断。",
    );
  if (input.timeMode === "trueSolar")
    warnings.push(
      "真太阳时用经度差与均时差近似校正，均时差约有分钟级误差；临近换日或时辰边界请按天文历表复核。年/月节界与起运仍按北京时间物理时刻。",
    );
  if (directions.size > 1)
    warnings.push("出生区间跨年干阴阳变化，顺逆运均可能，需补充准确钟点。");
  const prev = first.getLunar().getPrevJie(),
    next = first.getLunar().getNextJie();
  const luck: Luck = {
    direction: directions.has(true) ? "forward" : "backward",
    precision: precise ? "exact" : "range",
    startAgeRange: [Math.min(...ages), Math.max(...ages)],
    exactStart: precise ? starts[0] : null,
    startRange: range(starts),
    cycles: [...cycleGroups.values()]
      .flatMap((m) =>
        [...m.entries()].map(([index, v]) => ({
          index,
          ganzhi: v.ganzhi,
          startRange: range(v.start),
          endRange: range(v.end),
        })),
      )
      .sort((a, b) => a.index - b.index || a.ganzhi.localeCompare(b.ganzhi)),
    method:
      "阳男阴女顺、阴男阳女逆；以年干阴阳；到相应前/后一个节，三日一岁，按分钟折算（lunar sect=2）；不以中气起运",
  };
  return {
    input,
    solarDate: day.toYmd(),
    lunarDate: day.getLunar().toString(),
    birthRange: [stamp(first), stamp(last)],
    correctedClock: primary.corrected,
    correctionMinutes: primary.correction,
    pillars: primary.pillars,
    variants,
    relations: relations(primary.pillars),
    terms: {
      previous: { name: prev.getName(), at: stamp(prev.getSolar()) },
      next: { name: next.getName(), at: stamp(next.getSolar()) },
    },
    luck,
    warnings,
    audit: {
      engineVersion: ENGINE_VERSION,
      calendarVersion: "lunar-typescript/1.8.6",
      timezone: birthClock.timeZone
        ? "排盘节界与起运采用 UTC+08:00 固定北京时间，出生时钟按 IANA 历史规则换算"
        : "UTC+08:00 固定北京时间（不采用历史夏令时）",
      ...(birthClock.timeZone ? { birthTimeZone: birthClock.timeZone } : {}),
      dayHourClock: input.timeMode,
      yearBoundary: "立春时刻",
      monthBoundary: "十二节时刻",
      dayBoundary: input.dayBoundary,
      aiUsed: false,
    },
  };
}
export function annualBoundary(year: number) {
  const l = Solar.fromYmd(year, 2, 10).getLunar(),
    n = Solar.fromYmd(year + 1, 2, 10).getLunar();
  return {
    ganzhi: l.getYearInGanZhiExact(),
    start: stamp(l.getJieQiTable()["立春"]),
    end: stamp(n.getJieQiTable()["立春"]),
  };
}
export const calendarSerial = serial;
