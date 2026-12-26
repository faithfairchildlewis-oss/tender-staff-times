import { staffSlotEnd, type ScheduleData, type Day, type Slot } from "@/data/schedule";

/** Standard 30-min slot grid the center operates on. */
export const DEFAULT_TIMES: string[] = [
  "7:00 AM","7:30 AM","8:00 AM","8:30 AM",
  "9:00 AM","9:30 AM","10:00 AM","10:30 AM","11:00 AM","11:30 AM",
  "12:00 PM","12:30 PM","1:00 PM","1:30 PM","2:00 PM","2:30 PM",
  "3:00 PM","3:30 PM","4:00 PM","4:30 PM","5:00 PM","5:30 PM",
];

/** Canonical room display order — always used for grid/room views regardless
 *  of the order rooms happen to appear in a week's stored `rooms` array. */
export const DEFAULT_ROOMS = ["M.O.D.", "Room F", "Room I", "G/H", "J/K", "SAC"];

/** Sort a rooms list into the canonical display order. Unknown rooms go last. */
export function canonicalRooms(rooms: string[] | undefined | null): string[] {
  const list = rooms?.length ? rooms : DEFAULT_ROOMS;
  const rank = (r: string) => {
    const i = DEFAULT_ROOMS.indexOf(r);
    return i === -1 ? DEFAULT_ROOMS.length : i;
  };
  return [...list].sort((a, b) => rank(a) - rank(b));
}

export const DAY_NAMES = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"] as const;

/** Dates (ISO YYYY-MM-DD) when SAC operates all day instead of its usual
 *  7:00–8:30 AM / 2:30–5:30 PM windows. */
export const SAC_ALL_DAY_DATES = new Set<string>([
  "2026-09-21",
  // Mon Nov 2 & Tue Nov 3, 2026: SAC open all day
  "2026-11-02", "2026-11-03",
  // Mon–Wed Nov 23–25, 2026: SAC open all day
  "2026-11-23", "2026-11-24", "2026-11-25",
  // Mon-Wed Dec 28-30, 2026: SAC open all day
  "2026-12-28", "2026-12-29", "2026-12-30",
]);

/** Dates (ISO YYYY-MM-DD) when SAC closes early, as minutes past midnight —
 *  no staffing minimum from that time onward. */
export const SAC_EARLY_CLOSE_MINUTES: Record<string, number> = {
  // Wed Nov 25, 2026: SAC closes at 4:30 PM.
  "2026-11-25": 16 * 60 + 30,
};

/** Dates (ISO YYYY-MM-DD) when SAC needs 2 staff at every open slot that day
 *  (instead of the usual 1). */
export const SAC_TWO_STAFF_DATES = new Set<string>([
  // Mon Nov 23 & Tue Nov 24, 2026
  "2026-11-23", "2026-11-24",
]);

/** Dates (ISO YYYY-MM-DD) when J/K needs only 1 staff at every open slot
 *  (no 2-staff windows). */
export const J_K_SINGLE_STAFF_DATES = new Set<string>([
  // Week of Oct 26–30, 2026: smaller group that week.
  "2026-10-26","2026-10-27","2026-10-28","2026-10-29","2026-10-30",
  // Mon–Wed Nov 23–25, 2026
  "2026-11-23","2026-11-24","2026-11-25",
]);

/** Dates (ISO YYYY-MM-DD) when J/K needs only 1 staff from 1:00 PM onward. */
export const J_K_SINGLE_STAFF_AFTERNOON_DATES = new Set<string>([
  // Week of Nov 16–20, 2026
  "2026-11-16","2026-11-17","2026-11-18","2026-11-19","2026-11-20",
]);

/** Extra SAC open windows on specific dates, as [startMin, endMin) minutes past
 *  midnight — used when a staff member is scheduled into SAC outside the usual
 *  windows, so the room still counts as open in the grid and room views. */
export const SAC_EXTRA_WINDOWS: Record<string, [number, number][]> = {
  // McKenzie arrives 1:00 PM on Monday, Oct 12 and stays to close.
  "2026-10-12": [[13 * 60, 17 * 60 + 30]],
};

/** SAC closed windows on specific dates, as [startMin, endMin) minutes past
 *  midnight — overrides the usual open windows. */
export const SAC_CLOSED_WINDOWS: Record<string, [number, number][]> = {
  // Wed Oct 21: SAC closes at 7:30 AM, reopens 2:30 PM.
  "2026-10-21": [[7 * 60 + 30, 8 * 60 + 30]],
  // Week of Oct 26–30, 2026: SAC opens at 7:30 AM instead of the usual 7:00 AM.
  "2026-10-26": [[7 * 60 + 30, 8 * 60 + 30]],
  "2026-10-27": [[7 * 60 + 30, 8 * 60 + 30]],
  "2026-10-28": [[7 * 60 + 30, 8 * 60 + 30]],
  "2026-10-29": [[7 * 60 + 30, 8 * 60 + 30]],
  "2026-10-30": [[7 * 60 + 30, 8 * 60 + 30]],
  // Week of Nov 16–20, 2026: SAC closes at 7:30 AM (reopens 2:30 PM).
  "2026-11-16": [[7 * 60 + 30, 8 * 60 + 30]],
  "2026-11-17": [[7 * 60 + 30, 8 * 60 + 30]],
  "2026-11-18": [[7 * 60 + 30, 8 * 60 + 30]],
  "2026-11-19": [[7 * 60 + 30, 8 * 60 + 30]],
  "2026-11-20": [[7 * 60 + 30, 8 * 60 + 30]],
};

/** Rooms closed for the whole day on specific dates (ISO YYYY-MM-DD → rooms).
 *  A closed room has no staffing minimum and shows as closed in the grid. */
export const CLOSED_ROOMS_DATES: Record<string, string[]> = {
};

/** Rooms closed for part of a day on specific dates, as [startMin, endMin)
 *  minutes past midnight. */
export const ROOM_CLOSED_WINDOWS: Record<string, Record<string, [number, number][]>> = {
  // Wed Oct 21: Room I open 7:00 AM–12:00 PM only.
  "2026-10-21": { "Room I": [[12 * 60, 24 * 60]] },
};

/** ISO date for a day of the week, derived from the week's start date.
 *  Uses UTC math so DST transitions can't shift the calendar date. */
function dayIso(startDate: string, dayIndex: number): string | null {
  const m = startDate.match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (!m) return null;
  const d = new Date(Date.UTC(+m[1], +m[2] - 1, +m[3] + dayIndex));
  return d.toISOString().slice(0, 10);
}

function parseTime(t: string): number {
  const m = t.match(/(\d+):(\d+)\s*(AM|PM)/i);
  if (!m) return 0;
  let h = parseInt(m[1]);
  const min = parseInt(m[2]);
  if (m[3].toUpperCase() === "PM" && h !== 12) h += 12;
  if (m[3].toUpperCase() === "AM" && h === 12) h = 0;
  return h * 60 + min;
}

/** Returns the minimum number of staff for a room at a given time slot.
 *  SAC is staffed only 7:00–7:30 AM and 2:30–5:30 PM. */
export function minimumFor(
  room: string,
  time: string,
  startDate?: string | null,
  dayDate?: string | null,
): number | null {
  const m = parseTime(time);
  const HM = (h: number, mn: number) => h * 60 + mn;
  // Center closes at 5:30 PM — no room is staffed from the 5:30 PM slot onward.
  if (m >= HM(17, 30)) return null;
  // One-off: SAC closes early on specific dates — no staffing minimum from
  // that time onward (checked before the 4:30 PM combine-into-SAC rule).
  if (room === "SAC" && dayDate && SAC_EARLY_CLOSE_MINUTES[dayDate] !== undefined && m >= SAC_EARLY_CLOSE_MINUTES[dayDate]) return null;
  // 4:30 PM: all remaining children combine into SAC. Every other room closes,
  // and SAC needs 2 staff until the 5:30 PM close.
  if (m >= HM(16, 30)) return room === "SAC" ? 2 : null;
  // One-off: room closed for the whole day on specific dates.
  if (dayDate && CLOSED_ROOMS_DATES[dayDate]?.includes(room)) return null;
  if (dayDate && ROOM_CLOSED_WINDOWS[dayDate]?.[room]?.some(([s, e]) => m >= s && m < e)) return null;
  if (room === "SAC") {
    if (dayDate && SAC_CLOSED_WINDOWS[dayDate]?.some(([s, e]) => m >= s && m < e)) return null;
    // One-off: SAC needs 2 staff all day on specific dates, except the early
    // morning open (7:00, 7:30, 8:00) which still needs just 1.
    if (dayDate && SAC_TWO_STAFF_DATES.has(dayDate) && m >= HM(7, 0) && m < HM(8, 30)) return 1;
    if (dayDate && SAC_TWO_STAFF_DATES.has(dayDate) && m >= HM(7, 0) && m < HM(17, 30)) return 2;
    // Open 7:00–8:30 AM (slots 7:00, 7:30, 8:00) and 2:30–5:30 PM (slots 2:30–5:00).
    if ((m >= HM(7, 0) && m < HM(8, 30)) || (m >= HM(14, 30) && m < HM(17, 30))) return 1;
    // One-off: SAC open all day on specific dates.
    if (dayDate && SAC_ALL_DAY_DATES.has(dayDate) && m >= HM(7, 0) && m < HM(17, 30)) return 1;
    // One-off: extra open windows on specific dates.
    const extra = dayDate ? SAC_EXTRA_WINDOWS[dayDate] : undefined;
    if (extra?.some(([s, e]) => m >= s && m < e)) return 1;
    return null;
  }
  if (room === "Room F" || room === "Room I") {
    // Rooms F and I close out at 4:00 PM — children combine into other rooms,
    // so no staffing minimum from the 4:00 PM slot onward.
    return m >= HM(16, 0) ? null : 1;
  }
  if (room === "G/H") {
    // Closed 12:30–2:30 PM for nap — children combine into J/K.
    // The nap closure ended the week of 2026-09-21: from that week on G/H
    // stays open 12:30–2:30 PM with the normal 1-staff minimum.
    const napClosureActive = !startDate || startDate < "2026-09-21";
    if (napClosureActive && m >= HM(12, 30) && m < HM(14, 30)) return null;
    // 2 staff 9:00 AM–12:00 PM and 3:00 PM–4:30 PM (inclusive), else 1.
    if ((m >= HM(9, 0) && m <= HM(12, 0)) || (m >= HM(15, 0) && m <= HM(16, 30))) return 2;
    return 1;
  }
  if (room === "J/K") {
    // One-off: only 1 staff needed all day on specific dates.
    if (dayDate && J_K_SINGLE_STAFF_DATES.has(dayDate)) return 1;
    if (dayDate && J_K_SINGLE_STAFF_AFTERNOON_DATES.has(dayDate) && m >= HM(13, 0)) return 1;
    // 2 staff 9:00 AM–12:00 PM and 3:00 PM–4:30 PM (inclusive), else 1.
    // 7:00–9:00 AM and 12:30 PM–2:30 PM only need 1 staff.
    if ((m >= HM(9, 0) && m <= HM(12, 0)) || (m >= HM(15, 0) && m <= HM(16, 30))) return 2;
    return 1;
  }
  return 1;
}

/** Rebuilds days[].slots from staff_daily + minimums so the room-grid view
 *  stays in sync with the per-staff schedule that admins edit. */
export function deriveDays(s: ScheduleData, startDate?: string | null): Day[] {
  const rooms = canonicalRooms(s.rooms);
  return s.days.map((d, di) => {
    const dayDate = startDate ? dayIso(startDate, di) : null;
    const baseTimes = d.slots?.length ? d.slots.map((sl) => sl.time) : DEFAULT_TIMES;
    const arrivalTimes = Object.values(s.staff_daily ?? {}).flatMap((byDay) =>
      (byDay[d.day] ?? []).map((block) => block.time),
    );
    const times = [...new Set([...baseTimes, ...arrivalTimes])].sort((a, b) => parseTime(a) - parseTime(b));
    const slots: Slot[] = times.map((time) => {
      const assignments: Record<string, string[] | null> = {};
      const minimums: Record<string, number> = {};
      const understaffed: string[] = [];
      for (const r of rooms) {
        const min = minimumFor(r, time, startDate, dayDate);
        if (min === null) {
          assignments[r] = null;
          continue;
        }
        minimums[r] = min;
        const staffed: string[] = [];
        for (const [name, byDay] of Object.entries(s.staff_daily ?? {})) {
          const blocks = byDay?.[d.day] ?? [];
          if (blocks.some((b) => parseTime(b.time) <= parseTime(time) && parseTime(time) < parseTime(staffSlotEnd(b.time)) && b.rooms.includes(r))) {
            staffed.push(name);
          }
        }
        assignments[r] = staffed;
        if (staffed.length < min) understaffed.push(r);
      }
      return { time, assignments, minimums, understaffed };
    });
    return { day: d.day, date: d.date, slots };
  });
}

/** Expand shifts into half-hour entries, retaining exact off-grid arrivals. */
export function expandBlocks(blocks: { start: string; end: string; rooms: string[] }[]): { time: string; rooms: string[] }[] {
  const out: { time: string; rooms: string[] }[] = [];
  for (const b of blocks) {
    const start = parseTime(b.start);
    const end = parseTime(b.end);
    if (start < 7 * 60 || end > 17 * 60 + 30 || end <= start || !DEFAULT_TIMES.includes(b.end)) continue;
    for (let time = b.start; parseTime(time) < end; time = staffSlotEnd(time)) {
      out.push({ time, rooms: [...b.rooms] });
    }
  }
  return out;
}

/** Build an empty week scaffold. */
export function blankSchedule(weekLabel: string): ScheduleData {
  return {
    center: "Tender Years of Deale",
    week: weekLabel,
    rooms: [...DEFAULT_ROOMS],
    days: DAY_NAMES.map((day, i) => ({
      day,
      date: "",
      slots: DEFAULT_TIMES.map((time) => ({
        time,
        assignments: Object.fromEntries(
          DEFAULT_ROOMS.map((r) => [r, minimumFor(r, time) === null ? null : []]),
        ),
        minimums: Object.fromEntries(
          DEFAULT_ROOMS.flatMap((r) => {
            const m = minimumFor(r, time);
            return m === null ? [] : [[r, m] as const];
          }),
        ),
        understaffed: [],
      })),
    })),
    staff: {},
    staff_daily: {},
  };
}