import { CalendarHeart } from "lucide-react";
import { type ScheduleData } from "@/data/schedule";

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
      <div className="mx-auto w-16 h-16 rounded-full bg-lilac/60 flex items-center justify-center mb-4">
        <CalendarHeart className="w-8 h-8 text-primary" aria-hidden="true" />
      </div>
      <div className="text-lg font-bold text-foreground">No Hours Scheduled Yet</div>
      <p className="text-sm text-muted-foreground mt-2">
        You're not on the schedule this week, but please reach out to Michelle if you are available.
      </p>
    </div>
  );
}