/** Resolve a civil wall clock using IANA historical offsets, without the process TZ. */
export const BEIJING_OFFSET_MS = 8 * 3600_000;
type Fold = "earlier" | "later";

export function makeBirthClock(timeZone: string | undefined, aroundWallMs: number) {
  if (timeZone === undefined) {
    return {
      timeZone: undefined,
      toWall: (instant: number) => instant + BEIJING_OFFSET_MS,
      candidates: (wall: number) => [wall - BEIJING_OFFSET_MS],
    };
  }
  if (
    typeof timeZone !== "string" ||
    !/^(UTC|[A-Za-z_]+(?:\/[A-Za-z0-9._+\-]+)+)$/.test(timeZone) ||
    timeZone.length > 100
  ) throw Error("请选择有效的 IANA 出生时区，例如 Asia/Shanghai。");
  let fmt: Intl.DateTimeFormat;
  try {
    fmt = new Intl.DateTimeFormat("en-GB-u-nu-latn", {
      timeZone, hourCycle: "h23", year: "numeric", month: "2-digit",
      day: "2-digit", hour: "2-digit", minute: "2-digit", second: "2-digit",
    });
  } catch {
    throw Error("出生时区无效或当前环境不支持该时区。");
  }
  function toWall(instant: number) {
    const parts: Record<string, number> = {};
    for (const p of fmt.formatToParts(instant))
      if (p.type !== "literal") parts[p.type] = Number(p.value);
    return Date.UTC(parts.year, parts.month - 1, parts.day, parts.hour, parts.minute, parts.second);
  }
  // Dates requested are within one local day; the broader probe covers the
  // maximum zone offsets, date skips and both sides of nearby transitions.
  const offsets = new Set<number>();
  for (let h = -48; h <= 72; h += 4) {
    const probe = aroundWallMs + h * 3600_000;
    offsets.add(toWall(probe) - probe);
  }
  return {
    timeZone: fmt.resolvedOptions().timeZone,
    toWall,
    candidates: (wall: number) =>
      [...new Set([...offsets].map((offset) => wall - offset))]
        .filter((instant) => toWall(instant) === wall)
        .sort((a, b) => a - b),
  };
}

export function requireBirthInstant(instants: number[], fold?: Fold) {
  if (instants.length === 0)
    throw Error("出生地时钟在这个时间向前跳过，该时间不存在；请核对出生记录。");
  if (instants.length > 1 && !fold)
    throw Error("出生地时钟回拨，这个时间出现两次；请选择第一次或第二次。");
  return fold === "later" ? instants.at(-1)! : instants[0];
}
