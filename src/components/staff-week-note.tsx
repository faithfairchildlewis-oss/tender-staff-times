import { type ScheduleData } from "@/data/schedule";
import illustration from "./staff-sun-calendar.asset.json";

export function hasScheduledDays(schedule: ScheduleData, name: string): boolean {
  return schedule.days.some((day) =>
    (schedule.staff_daily?.[name]?.[day.day]?.length ?? 0) > 0 ||
    schedule.staff[name]?.pending_days?.includes(day.day),
  );
}

export function StaffWeekNote({ schedule, name }: { schedule: ScheduleData; name: string }) {
  if (hasScheduledDays(schedule, name)) return null;
  return (
    <div className="bg-card rounded-2xl shadow-sm px-6 py-10 text-center mb-3">
      <img
        src={illustration.url}
        alt=""
        width={96}
        height={96}
        className="mx-auto w-24 h-24 object-contain mb-4"
      />
      <div className="text-lg font-bold text-foreground">No Hours Scheduled Yet</div>
      <p className="text-sm text-muted-foreground mt-2">
        You're not on the schedule this week, but please reach out to Michelle if you are available.
      </p>
    </div>
  );
}