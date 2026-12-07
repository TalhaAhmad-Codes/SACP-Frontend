import { motion } from "framer-motion";
import Card from "@shared/components/Dashboard/Card";

export default function AutomationRules({ data }) {
  return (
    <Card title="Automation rules" subtitle="Personalized reminders, sent automatically" footer="Manage rules →">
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
            <div><p className="text-sm font-medium text-gray-800 dark:text-gray-100">✓ {r.title}</p><p className="text-xs text-gray-400 dark:text-gray-400">{r.sub}</p></div>
            <span className="text-sidebar-caption text-gray-400 dark:text-gray-400">{r.status}</span>
          </motion.div>
        ))}
      </div>
    </Card>
  );
}