import { describe, expect, it } from "vitest";
import { paidHoursForStaff } from "./payroll";

describe("weekly paid hours", () => {
  it("pays Michelle exactly 40 hours every week, including closures", () => {
    expect(paidHoursForStaff("Michelle", 25)).toBe(40);
    expect(paidHoursForStaff("Michelle", 42)).toBe(40);
    expect(paidHoursForStaff("Michelle", 0)).toBe(40);
    expect(paidHoursForStaff("MICHELLE", 25)).toBe(40);
    expect(paidHoursForStaff("Sam", 25)).toBe(25);
  });
});