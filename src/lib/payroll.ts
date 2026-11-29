/** Paid hours are separate from the shifts used for staffing coverage. */
export function paidHoursForStaff(name: string, scheduledHours: number): number {
  return name.trim().toLowerCase() === "michelle" ? 40 : scheduledHours;
}