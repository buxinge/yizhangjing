export const ENGINE_VERSION = "buxinge-bazi/0.3.0";
export const RULE_VERSION = "ziping-mangpai/0.2.0";
export type BirthInput = {
  calendar: "solar" | "lunar";
  year: number;
  month: number;
  day: number;
  leap?: boolean;
  sex: "male" | "female";
  time?: string;
  hourBranch?: string;
  timeMode: "beijing" | "civil" | "trueSolar";
  birthTimeZone?: string;
  repeatedClock?: "earlier" | "later";
  longitude?: number;
  place?: string;
  dayBoundary: "zi23" | "midnight";
};
export type Pillar = {
  id: string;
  label: string;
  ganzhi: string;
  stem: string;
  branch: string;
  god: string;
  hidden: { stem: string; god: string }[];
  stage: string;
  void: string;
};
export type Relation = {
  id: string;
  kind: string;
  from: string;
  to: string;
  characters: string;
  detail: string;
  effective: boolean;
};
export type LuckCycle = {
  index: number;
  ganzhi: string;
  startRange: string[];
  endRange: string[];
};
export type Luck = {
  direction: "forward" | "backward";
  precision: "exact" | "range";
  startAgeRange: number[];
  exactStart: string | null;
  startRange: string[];
  cycles: LuckCycle[];
  method: string;
};
export type Chart = {
  input: BirthInput;
  solarDate: string;
  lunarDate: string;
  birthRange: string[];
  correctedClock: string;
  correctionMinutes: number;
  pillars: Pillar[];
  variants: { at: string; pillars: Pillar[] }[];
  relations: Relation[];
  terms: {
    previous: { name: string; at: string };
    next: { name: string; at: string };
  };
  luck: Luck;
  warnings: string[];
  audit: {
    engineVersion: string;
    calendarVersion: string;
    timezone: string;
    birthTimeZone?: string;
    dayHourClock?: "beijing" | "civil" | "trueSolar";
    yearBoundary: string;
    monthBoundary: string;
    dayBoundary: string;
    aiUsed: false;
  };
};
