/** Staff shift-list display only; never changes the current schedule or payroll. */
export function visibleStaffWeeks<T extends { start_date?: string | null }>(
  weeks: readonly T[],
  now: Date = new Date(),
): T[] {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/New_York", year: "numeric", month: "2-digit", day: "2-digit",
  }).formatToParts(now);
  const part = (type: string) => parts.find((p) => p.type === type)?.value ?? "";
  const easternToday = `${part("year")}-${part("month")}-${part("day")}`;

  return weeks.filter((week) => {
    const start = week.start_date;
    if (!start || !/^\d{4}-\d{2}-\d{2}$/.test(start) || start < "2027-01-04") return false;
    // Calendar-date arithmetic avoids host timezone and daylight-saving shifts.
    const friday = new Date(`${start}T00:00:00Z`);
    if (!Number.isFinite(friday.getTime()) || friday.toISOString().slice(0, 10) !== start) return false;
    friday.setUTCDate(friday.getUTCDate() + 4);
    return friday.toISOString().slice(0, 10) >= easternToday;
  }).sort((a, b) => (a.start_date ?? "").localeCompare(b.start_date ?? ""));
}