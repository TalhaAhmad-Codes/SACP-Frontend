// MyCampaigns.jsx
import { motion } from "framer-motion";
import { Megaphone } from "lucide-react";
import Card from "@shared/components/Dashboard/Card";
const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 8 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.25, delay },
});
const STATUS_STYLE = {
  Completed:
    "bg-emerald-50 border-emerald-200 text-emerald-700 dark:bg-emerald-500/15 dark:border-emerald-500/30 dark:text-emerald-300",
  Scheduled:
    "bg-blue-50 border-blue-200 text-blue-700 dark:bg-blue-500/15 dark:border-blue-500/30 dark:text-blue-300",
  Draft:
    "bg-slate-100 border-slate-300 text-slate-600 dark:bg-slate-500/15 dark:border-slate-500/30 dark:text-slate-300",
  Running:
    "bg-amber-50 border-amber-200 text-amber-700 dark:bg-amber-500/15 dark:border-amber-500/30 dark:text-amber-300",
  Active:
    "bg-emerald-50 border-emerald-200 text-emerald-700 dark:bg-emerald-500/15 dark:border-emerald-500/30 dark:text-emerald-300",
  Disabled:
    "bg-slate-100 border-slate-300 text-slate-500 dark:bg-slate-500/15 dark:border-slate-500/30 dark:text-slate-400",
};
export default function MyCampaigns({ data = [] }) {
  return (
    <Card
      title="My campaigns"
      subtitle="Your recent and scheduled communication"
      icon={Megaphone}
      iconColor="violet"
      badge="Active"
      footer="Manage campaigns →"
      className="h-full"
    >
      <div className="space-y-4">
        {data.map((c, index) => (
          <motion.div
            key={c.title}
            {...fadeUp(index * 0.06)}
            whileHover={{ y: -2 }}
            className="flex justify-between items-start"
          >
            <div>
              <p className="text-sm font-medium text-primary-text">{c.title}</p>
              <p className="text-xs text-secondary-text">{c.sub}</p>
            </div>
            <span
              className={`text-sidebar-caption px-2 py-0.5 rounded-full border font-medium ${STATUS_STYLE[c.status] || "bg-slate-100 border-slate-300 text-slate-600 dark:bg-slate-500/15 dark:border-slate-500/30 dark:text-slate-300"}`}
            >
              {c.status}
            </span>
          </motion.div>
        ))}
      </div>
    </Card>
  );
}
