import { CalendarDays } from "lucide-react";
import Card from "@shared/components/Dashboard/Card";
import { useStudentDashboardSections } from "../../store/StudentDashboardSections";

const UpcomingEvents = () => {
  const upcomingEvents = useStudentDashboardSections(
    (state) => state.upcomingEvents,
  );

  return (
    <Card
      title="Upcoming events"
      subtitle="Your academic reminders"
      headerAction={
        <button
          type="button"
          className="inline-flex items-center gap-2 text-xs font-medium text-blue-600 transition-colors hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300"
        >
          <CalendarDays aria-hidden="true" size={16} />
          Calendar
        </button>
      }
      className="h-full min-h-96"
    >
      <ul>
        {upcomingEvents.map((event) => (
          <li
            key={event.id}
            className="flex gap-3 border-b border-slate-200 py-4 first:pt-0 last:border-b-0 last:pb-0 dark:border-slate-700"
          >
            <div className="flex h-14 w-12 shrink-0 flex-col items-center justify-center rounded-lg bg-blue-50 text-blue-600 dark:bg-blue-500/10 dark:text-blue-300">
              <span className="text-lg font-bold leading-5">{event.day}</span>
              <span className="mt-1 text-[9px] font-medium leading-3">
                {event.month}
              </span>
            </div>
            <div className="min-w-0 pt-0.5">
              <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                {event.title}
              </h3>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                {event.course}
              </p>
              <p
                className={`mt-1.5 text-xs ${
                  event.isDeadline
                    ? "text-amber-600 dark:text-amber-300"
                    : "text-slate-500 dark:text-slate-400"
                }`}
              >
                {event.date}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </Card>
  );
};

export default UpcomingEvents;