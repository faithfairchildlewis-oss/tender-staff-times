import { describe, expect, it } from "vitest";
import { HIDDEN_HOME_STAFF_NAMES, visibleHomeStaffNames } from "./schedule";

describe("visibleHomeStaffNames", () => {
  it("hides former staff from the home page name list", () => {
    expect(visibleHomeStaffNames(["Vinnie", "Darcy", "Michelle", "Sam"])).toEqual([
      "Michelle",
      "Sam",
    ]);
  });

  it("keeps every other name and sorts A to Z", () => {
    expect(visibleHomeStaffNames(["sam", "Barb", "Ashley"])).toEqual(["Ashley", "Barb", "sam"]);
  });

  it("drops duplicates", () => {
    expect(visibleHomeStaffNames(["Sam", "Sam"])).toEqual(["Sam"]);
  });

  it("lists Vinnie and Darcy as the hidden names", () => {
    expect(HIDDEN_HOME_STAFF_NAMES).toContain("Vinnie");
    expect(HIDDEN_HOME_STAFF_NAMES).toContain("Darcy");
  });
});
