import { describe, expect, it } from "vitest";
import { DAYS, normalizeStaffInfo, type ScheduleData } from "../data/schedule";
import { hasScheduledDays } from "./staff-week-note";

function week(): ScheduleData {
  return {
    center: "Tender Years", week: "This week", rooms: [],
    days: DAYS.map((day) => ({ day, date: "", slots: [] })),
    staff: { Courtney: normalizeStaffInfo({}) }, staff_daily: {},
  };
}

describe("staff empty-week note eligibility", () => {
  it("shows the note for a week without shifts", () => {
    expect(hasScheduledDays(week(), "Courtney")).toBe(false);
  });
  it("does not show the note when any day has a shift, even with zero saved hours", () => {
    const schedule = week();
    schedule.staff_daily["Courtney"] = { Friday: [{ time: "2:45 PM", rooms: [] }] };
    expect(hasScheduledDays(schedule, "Courtney")).toBe(true);
  });
  it("does not show the note when any day is pending/TBD", () => {
    const schedule = week();
    schedule.staff["Courtney"] = normalizeStaffInfo({ pending_days: ["Wednesday"] });
    expect(hasScheduledDays(schedule, "Courtney")).toBe(true);
  });
  it("checks each week separately instead of using shifts from another week", () => {
    const otherWeek = week();
    otherWeek.staff_daily["Courtney"] = { Monday: [{ time: "7:00 AM", rooms: [] }] };
    expect(hasScheduledDays(otherWeek, "Courtney")).toBe(true);
    expect(hasScheduledDays(week(), "Courtney")).toBe(false);
  });
  it("shows the note for a staff member absent from the viewed week's roster", () => {
    expect(hasScheduledDays(week(), "Chloe")).toBe(false);
  });
});