// AutomationRules.jsx
import { motion } from "framer-motion";
import { Zap } from "lucide-react";
import Card from "@shared/components/Dashboard/Card";
const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 8 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.25, delay },
});
export default function AutomationRules({ data = [] }) {
  return (
    <Card
      title="Automation rules"
      subtitle="Personalized reminders, sent automatically"
      icon={Zap}
      iconColor="green"
      badge="On"
      footer="Manage rules →"
      className="h-full"
    >
      <div className="space-y-4">
        {data.map((r, index) => (
          <motion.div
            key={r.title}
            {...fadeUp(index * 0.06)}
            whileHover={{ y: -2 }}
            className="flex justify-between items-start"
          >
            <div>
              <p className="text-sm font-medium text-primary-text">
                ✓ {r.title}
              </p>
              <p className="text-xs text-secondary-text">{r.sub}</p>
            </div>
            <span className="text-sidebar-caption text-secondary-text">
              {r.status}
            </span>
          </motion.div>
        ))}
      </div>
    </Card>
  );
}
