import { describe, expect, it } from "vitest";
import { visibleStaffWeeks } from "./staff-visible-weeks";

const weeks = ["2027-01-11", "2026-12-28", "2027-01-04", "2026-12-21"].map((start_date) => ({ start_date }));
const starts = (now: string) => visibleStaffWeeks(weeks, new Date(now)).map((week) => week.start_date);

describe("staff visible shift weeks", () => {
  it("always hides weeks before January 4, 2027 and sorts remaining live weeks", () => {
    expect(starts("2026-12-31T14:31:00Z")).toEqual(["2027-01-04", "2027-01-11"]);
  });
  it("keeps the week in progress from Monday onward", () => {
    expect(starts("2027-01-04T05:00:00Z")).toEqual(["2027-01-04", "2027-01-11"]);
    expect(starts("2027-01-06T17:00:00Z")).toEqual(["2027-01-04", "2027-01-11"]);
  });
  it("keeps a week through the last instant of Friday Eastern, then drops it Saturday", () => {
    expect(starts("2027-01-09T04:59:59.999Z")).toEqual(["2027-01-04", "2027-01-11"]);
    expect(starts("2027-01-09T05:00:00Z")).toEqual(["2027-01-11"]);
  });
  it("uses Eastern daylight-saving time for the Friday boundary in summer", () => {
    const summer = [{ start_date: "2027-07-05" }];
    expect(visibleStaffWeeks(summer, new Date("2027-07-10T03:59:59.999Z"))).toEqual(summer);
    expect(visibleStaffWeeks(summer, new Date("2027-07-10T04:00:00Z"))).toEqual([]);
  });
  it("does not fall back when all live weeks are hidden or none are supplied", () => {
    expect(starts("2027-01-16T05:00:00Z")).toEqual([]);
    expect(visibleStaffWeeks([{ start_date: "2026-12-28" }], new Date("2026-12-31T14:31:00Z"))).toEqual([]);
    expect(visibleStaffWeeks([], new Date("2026-12-31T14:31:00Z"))).toEqual([]);
  });
  it("hides undated or invalid weeks without mutating its input", () => {
    const input = [{ start_date: null }, {}, { start_date: "invalid" }, { start_date: "2027-02-30" }];
    expect(visibleStaffWeeks(input)).toEqual([]);
    expect(weeks.map((week) => week.start_date)).toEqual(["2027-01-11", "2026-12-28", "2027-01-04", "2026-12-21"]);
  });
});