// CommunicationInsights.jsx
import { motion } from "framer-motion";
import { Lightbulb } from "lucide-react";
import Card from "@shared/components/Dashboard/Card";
const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 8 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.25, delay },
});
const INSIGHT_STYLE = [
  {
    card: "bg-amber-50 border-amber-200 dark:bg-amber-500/10 dark:border-amber-500/30",
    title: "text-amber-800 dark:text-amber-300",
  },
  {
    card: "bg-violet-50 border-violet-200 dark:bg-violet-500/10 dark:border-violet-500/30",
    title: "text-violet-800 dark:text-violet-300",
  },
  {
    card: "bg-rose-50 border-rose-200 dark:bg-rose-500/10 dark:border-rose-500/30",
    title: "text-rose-800 dark:text-rose-300",
  },
];
export default function CommunicationInsights({ data = [] }) {
  return (
    <Card
      title="Communication insights"
      subtitle="Students who may need your attention"
      icon={Lightbulb}
      iconColor="amber"
      badge="3 alerts"
      className="h-full"
    >
      <div className="space-y-3">
        {data.map((ins, index) => {
          const insightStyle = INSIGHT_STYLE[index % INSIGHT_STYLE.length];
          return (
            <motion.div
              key={ins.title}
              {...fadeUp(index * 0.06)}
              whileHover={{ y: -2 }}
              className={`flex gap-3 p-3 rounded-xl border text-primary-text ${insightStyle.card}`}
            >
              <span>{ins.icon}</span>
              <div>
                <p className={`text-sm font-semibold ${insightStyle.title}`}>
                  {ins.title}
                </p>
                <p className="text-xs text-secondary-text opacity-90">
                  {ins.sub}
                </p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </Card>
  );
}
