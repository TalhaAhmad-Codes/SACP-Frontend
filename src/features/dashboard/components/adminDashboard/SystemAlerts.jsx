import { motion } from "framer-motion";
import { Activity, CheckCircle2, TriangleAlert } from "lucide-react";

const alerts = [
  { title: "3 failed automation executions", time: "12m ago" },
  { title: "Attendance alert", time: "14s ago" },
  { title: "Student behavior alert", time: "2h ago" },
];

export default function SystemAlerts() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className="flex h-full w-full min-w-0 flex-col rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition-all duration-300 hover:shadow-lg dark:border-slate-700 dark:bg-slate-800 sm:p-5"
    >
      <header className="flex items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-amber-600 dark:bg-amber-500/15 dark:text-amber-300">
            <TriangleAlert aria-hidden="true" size={19} />
          </span>
          <div className="min-w-0">
            <h2 className="truncate text-sm font-bold text-slate-900 dark:text-slate-100 sm:text-base">
              System alerts
            </h2>
            <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
              Recent activity
            </p>
          </div>
        </div>
        <span className="flex shrink-0 items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300">
          <Activity aria-hidden="true" size={12} />
          Live
        </span>
      </header>

      <div className="mt-4 flex flex-1 flex-col justify-center gap-2">
        {alerts.map((alert, index) => (
          <motion.article
            key={alert.title}
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.25, delay: index * 0.07 }}
            whileHover={{ x: 2 }}
            className="flex items-center justify-between gap-3 rounded-xl border border-rose-100 bg-rose-50/80 px-3 py-3 dark:border-rose-900/50 dark:bg-rose-950/30"
          >
            <div className="flex min-w-0 items-center gap-2.5">
              <span className="h-2 w-2 shrink-0 rounded-full bg-rose-500" />
              <p className="min-w-0 text-xs font-semibold text-slate-800 dark:text-slate-100 sm:text-sm">
                {alert.title}
              </p>
            </div>
            <time className="shrink-0 text-[11px] font-medium text-slate-500 dark:text-slate-400">
              {alert.time}
            </time>
          </motion.article>
        ))}
      </div>

      <footer className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 dark:border-slate-700">
        <span className="flex items-center gap-1.5 text-xs font-medium text-slate-600 dark:text-slate-300">
          <CheckCircle2
            aria-hidden="true"
            className="text-emerald-600 dark:text-emerald-400"
            size={14}
          />
          Monitoring active
        </span>
        <span className="text-xs text-slate-500 dark:text-slate-400">
          {alerts.length} recent
        </span>
      </footer>
    </motion.section>
  );
}
