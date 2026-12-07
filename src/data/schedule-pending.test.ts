import { describe, expect, it } from "vitest";
import { DAYS, dayHours, normalizeStaffInfo, type ScheduleData } from "./schedule";
import { deriveDays } from "../lib/schedule-derive";

describe("unconfirmed shifts", () => {
  it("keeps Sienna pending Monday through Friday without hours or coverage", () => {
    const info = normalizeStaffInfo({ pending_days: [...DAYS], hours: 0 });
    const schedule: ScheduleData = {
      center: "Tender Years", week: "December 7–11", rooms: ["SAC"],
      days: DAYS.map((day) => ({ day, date: "", slots: [{ time: "3:00 PM", assignments: {}, minimums: {}, understaffed: [] }] })),
      staff: { Sienna: info }, staff_daily: { Sienna: {} },
    };
    expect(info.pending_days).toEqual(["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"]);
    for (const day of DAYS) expect(dayHours(schedule, "Sienna", day)).toBe(0);
    for (const day of deriveDays(schedule, "2026-12-07")) {
      expect(day.slots[0]?.assignments["SAC"]).toEqual([]);
      expect(day.slots[0]?.understaffed).toContain("SAC");
    }
  });
});