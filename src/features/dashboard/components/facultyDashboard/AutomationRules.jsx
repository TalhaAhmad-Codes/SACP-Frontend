import { motion } from "framer-motion";
import Card from "@shared/components/Dashboard/Card";
import "../../Dashboard.css";

export default function AutomationRules({ data = [] }) {
  return (
    <Card
      title="Automation rules"
      subtitle="Personalized reminders, sent automatically"
      footer="Manage rules →"
      className="h-full"
    >
      <div className="space-y-4">
        {data.map((r, index) => (
          <motion.div
            key={r.title}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, delay: index * 0.06 }}
            whileHover={{ y: -2 }}
            className="flex justify-between items-start"
          >
            <div>
              <p className="text-sm font-medium text-primary-text">✓ {r.title}</p>
              <p className="text-xs text-secondary-text">{r.sub}</p>
            </div>
            <span className="text-sidebar-caption text-secondary-text">{r.status}</span>
          </motion.div>
        ))}
      </div>
    </Card>
  );
}