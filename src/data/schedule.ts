import data from "./schedule.json";

export type RoomName = "M.O.D." | "Room F" | "Room I" | "G/H" | "J/K" | "SAC";

export type Slot = {
  time: string;
  assignments: Record<string, string[] | null>;
  minimums: Record<string, number>;
  understaffed: string[];
};

export type Day = {
  day: string;
  date: string;
  slots: Slot[];
};

export type StaffDailyBlock = { time: string; rooms: string[] };

export type StaffInfo = {
  rate: number;
  hours: number;
  lunch: { type: "fixed" | "varies"; time?: string };
  daily_breaks: Record<string, { type: string; duration: string; time: string } | null>;
  pending_days?: string[];
};

export type ScheduleData = {
  center: string;
  week: string;
  rooms: string[];
  days: Day[];
  staff: Record<string, StaffInfo>;
  staff_daily: Record<string, Record<string, StaffDailyBlock[]>>;
};

/** Bundled fallback used when no schedule has been seeded to the database yet. */
export const fallbackSchedule = data as unknown as ScheduleData;

export const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"] as const;

export function staffNames(s: ScheduleData): string[] {
  return Object.keys(s.staff);
}

/** Former staff kept off the home page "Select your name" list. The database
 *  function all_staff_names() excludes the same names; this covers names that
 *  reach the home page from the current schedule itself. */
export const HIDDEN_HOME_STAFF_NAMES = ["Darcy", "Vinnie"] as const;

/** Home-page name list: de-duplicated, hidden names removed, sorted A to Z. */
export function visibleHomeStaffNames(names: Iterable<string>): string[] {
  const hidden = new Set<string>(HIDDEN_HOME_STAFF_NAMES);
  return Array.from(new Set(names)).filter((n) => !hidden.has(n)).sort();
}

/** Coerces a staff entry that may be missing or malformed (e.g. { hours: 10.5 }
 *  or lunch: "") into a well-formed StaffInfo so pages never crash reading
 *  lunch.type / daily_breaks. Missing or non-object lunch becomes
 *  { type: "varies" }; missing daily_breaks becomes {}; missing rate/hours 0. */
export function normalizeStaffInfo(raw: unknown): StaffInfo {
  const r = (raw && typeof raw === "object" ? raw : {}) as Partial<StaffInfo>;
  const lunchRaw = (r.lunch && typeof r.lunch === "object" ? r.lunch : {}) as Partial<StaffInfo["lunch"]>;
  const lunch: StaffInfo["lunch"] =
    lunchRaw.type === "fixed"
      ? { type: "fixed", time: typeof lunchRaw.time === "string" ? lunchRaw.time : undefined }
      : { type: "varies" };
  return {
    rate: typeof r.rate === "number" ? r.rate : 0,
    hours: typeof r.hours === "number" ? r.hours : 0,
    lunch,
    daily_breaks: r.daily_breaks && typeof r.daily_breaks === "object" ? r.daily_breaks : {},
    ...(Array.isArray(r.pending_days)
      ? { pending_days: r.pending_days.filter((day) => typeof day === "string" && DAYS.some((valid) => valid === day)) }
      : {}),
  };
}

/** Compress consecutive slot entries into time ranges with rooms. */
export function blocksForDay(s: ScheduleData, name: string, day: string) {
  const slots = s.staff_daily?.[name]?.[day] ?? [];
  if (slots.length === 0) return [] as { start: string; end: string; rooms: string[] }[];
  const out: { start: string; end: string; rooms: string[] }[] = [];
  let cur: { start: string; end: string; rooms: string[] } | null = null;
  for (const s of slots) {
    const end = staffSlotEnd(s.time);
    const sameRooms = cur && arrEq(cur.rooms, s.rooms) && cur.end === s.time;
    if (sameRooms && cur) {
      cur.end = end;
    } else {
      if (cur) out.push(cur);
      cur = { start: s.time, end, rooms: [...s.rooms] };
    }
  }
  if (cur) out.push(cur);
  return out;
}

function arrEq(a: string[], b: string[]) {
  if (a.length !== b.length) return false;
  return a.every((x, i) => x === b[i]);
}

function parseTime(t: string): number {
  const m = t.match(/(\d+):(\d+)\s*(AM|PM)/i);
  if (!m) return 0;
  let h = parseInt(m[1]);
  const min = parseInt(m[2]);
  const ap = m[3].toUpperCase();
  if (ap === "PM" && h !== 12) h += 12;
  if (ap === "AM" && h === 12) h = 0;
  return h * 60 + min;
}

function fmtTime(mins: number): string {
  let h = Math.floor(mins / 60);
  const m = mins % 60;
  const ap = h >= 12 ? "PM" : "AM";
  h = h % 12;
  if (h === 0) h = 12;
  return `${h}:${m.toString().padStart(2, "0")} ${ap}`;
}

/** Off-grid arrivals work only the remainder of the current half-hour. */
export function staffSlotEnd(t: string): string {
  return fmtTime((Math.floor(parseTime(t) / 30) + 1) * 30);
}

export function dayHours(s: ScheduleData, name: string, day: string): number {
  return (s.staff_daily?.[name]?.[day] ?? []).reduce(
    (hours, block) => hours + (parseTime(staffSlotEnd(block.time)) - parseTime(block.time)) / 60,
    0,
  );
}

export function weeklyHours(s: ScheduleData, name: string): number {
  return s.staff[name]?.hours ?? 0;
}