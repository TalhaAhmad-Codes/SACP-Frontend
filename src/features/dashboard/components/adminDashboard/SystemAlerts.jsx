import { motion } from "framer-motion";
import { Activity, CheckCircle2, TriangleAlert } from "lucide-react";
import Card from "@shared/components/Dashboard/Card";

const alerts = [
  { title: "3 failed automation executions", time: "12m ago" },
  { title: "Attendance alert", time: "14s ago" },
  { title: "Student behavior alert", time: "2h ago" },
];

export default function SystemAlerts() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className="flex h-full w-full min-w-0 flex-col"
    >
      <Card
        title={
          <div className="flex min-w-0 items-center justify-between gap-3">
            <div className="flex min-w-0 items-center gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-amber-600 dark:bg-amber-500/15 dark:text-amber-300">
                <TriangleAlert aria-hidden="true" size={19} />
              </span>
              <div className="min-w-0">
                <h2 className="truncate text-sm font-bold text-slate-900 dark:text-slate-100 sm:text-base">
                  System alerts
                </h2>
                <p className="mt-0.5 text-xs font-normal text-slate-500 dark:text-slate-400">
                  Recent activity
                </p>
              </div>
            </div>
            <span className="flex shrink-0 items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300">
              <Activity aria-hidden="true" size={12} />
              Live
            </span>
          </div>
        }
        footer={
          <div className="flex w-full min-w-0 items-center justify-between gap-2 border-t border-slate-100 pt-3 dark:border-slate-700/70">
            <span className="flex min-w-0 items-center gap-1.5 text-xs font-medium text-slate-600 dark:text-slate-300">
              <CheckCircle2
                aria-hidden="true"
                className="shrink-0 text-emerald-600 dark:text-emerald-400"
                size={14}
              />
              <span className="truncate">Monitoring active</span>
            </span>
            <span className="shrink-0 whitespace-nowrap text-xs font-normal text-slate-500 dark:text-slate-400">
              {alerts.length} recent
            </span>
          </div>
        }
        className="flex h-full w-full min-w-0 flex-1 flex-col transition-all duration-300 hover:shadow-lg"
      >
        <div className="flex h-full flex-col justify-center gap-2">
          {alerts.map((alert, index) => (
            <motion.article
              key={alert.title}
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.25, delay: index * 0.07 }}
              whileHover={{ x: 2 }}
              className="flex min-w-0 items-center justify-between gap-3 rounded-xl border border-rose-200/80 bg-rose-50/90 px-3 py-3 dark:border-rose-500/25 dark:bg-[#241624]"
            >
              <div className="flex min-w-0 items-center gap-2.5">
                <span className="h-2 w-2 shrink-0 rounded-full bg-rose-500" />
                <p className="truncate text-xs font-semibold text-slate-800 dark:text-slate-100 sm:text-sm">
                  {alert.title}
                </p>
              </div>
              <time className="shrink-0 whitespace-nowrap text-[11px] font-medium text-slate-500 dark:text-slate-400">
                {alert.time}
              </time>
            </motion.article>
          ))}
        </div>
      </Card>
    </motion.div>
  );
}