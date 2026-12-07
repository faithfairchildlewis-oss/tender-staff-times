import { describe, expect, it } from "vitest";
import { blocksForDay, dayHours } from "./schedule";
import { blankSchedule, DAY_NAMES, deriveDays, expandBlocks } from "../lib/schedule-derive";

function giannaWeek() {
  const schedule = blankSchedule("December 7–11, 2026");
  schedule.staff_daily['Gianna'] = Object.fromEntries(DAY_NAMES.map((day) => [
    day,
    expandBlocks([{ start: "2:45 PM", end: "5:30 PM", rooms: ["SAC"] }]),
  ]));
  return schedule;
}

describe("Gianna’s exact afternoon arrival", () => {
  it("keeps Monday–Friday at 2:45–5:30 PM, totaling 13.75 hours", () => {
    const schedule = giannaWeek();
    for (const day of DAY_NAMES) {
      expect(blocksForDay(schedule, "Gianna", day)).toEqual([
        { start: "2:45 PM", end: "5:30 PM", rooms: ["SAC"] },
      ]);
      expect(dayHours(schedule, "Gianna", day)).toBe(2.75);
    }
    expect(DAY_NAMES.reduce((sum, day) => sum + dayHours(schedule, "Gianna", day), 0)).toBe(13.75);
  });

  it("does not count Gianna as SAC coverage before 2:45 PM or after closing", () => {
    const schedule = giannaWeek();
    schedule.staff_daily['Sam'] = { Monday: [{ time: "2:30 PM", rooms: ["Room F"] }] };
    const monday = deriveDays(schedule, "2026-12-07").find((day) => day.day === "Monday");
    expect(monday?.slots.find((slot) => slot.time === "2:30 PM")?.assignments['SAC']).toEqual([]);
    expect(monday?.slots.find((slot) => slot.time === "2:45 PM")?.assignments['SAC']).toEqual(["Gianna"]);
    expect(monday?.slots.find((slot) => slot.time === "2:45 PM")?.assignments['Room F']).toEqual(["Sam"]);
    expect(monday?.slots.find((slot) => slot.time === "3:00 PM")?.assignments['SAC']).toEqual(["Gianna"]);
    expect(monday?.slots.find((slot) => slot.time === "5:30 PM")?.assignments['SAC']).toBeNull();
  });

  it("leaves standard half-hour shifts unchanged", () => {
    const schedule = blankSchedule("December 7–11, 2026");
    schedule.staff_daily['Ashley'] = { Tuesday: expandBlocks([{ start: "9:00 AM", end: "12:00 PM", rooms: ["J/K"] }]) };
    expect(dayHours(schedule, "Ashley", "Tuesday")).toBe(3);
    expect(blocksForDay(schedule, "Ashley", "Tuesday")).toEqual([{ start: "9:00 AM", end: "12:00 PM", rooms: ["J/K"] }]);
  });
});