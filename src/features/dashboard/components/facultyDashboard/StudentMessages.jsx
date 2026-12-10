// StudentMessages.jsx
import { motion } from "framer-motion";
import { MessagesSquare } from "lucide-react";
import Card from "@shared/components/Dashboard/Card";
const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 8 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.25, delay },
});
const TAG_DARK = {
  "High priority": "dark:text-rose-400",
  "In progress": "dark:text-amber-300",
  Resolved: "dark:text-emerald-300",
  Pending: "dark:text-amber-300",
};
export default function StudentMessages({ data = [] }) {
  return (
    <Card
      title="Student messages"
      subtitle="All prioritized queries from your students"
      icon={MessagesSquare}
      iconColor="rose"
      badge="New"
      footer="View all messages →"
      className="h-full"
    >
      <div className="space-y-4">
        {data.map((m, index) => (
          <motion.div
            key={m.name}
            {...fadeUp(index * 0.06)}
            whileHover={{ y: -2 }}
            className="flex justify-between items-start"
          >
            <div className="flex gap-2">
              <span className="w-2 h-2 rounded-full mt-1.5 shrink-0 bg-rose-500" />
              <div>
                <p className="text-sm font-medium text-primary-text">
                  {m.name}
                </p>
                <p className="text-xs text-secondary-text">{m.msg}</p>
              </div>
            </div>
            <span
              className={`text-xs ${m.tagColor || "text-secondary-text"} ${TAG_DARK[m.tag] || "dark:text-slate-300"}`}
            >
              {m.tag}
            </span>
          </motion.div>
        ))}
      </div>
    </Card>
  );
}
