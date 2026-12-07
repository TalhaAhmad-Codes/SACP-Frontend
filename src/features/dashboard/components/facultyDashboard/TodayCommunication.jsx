
import { motion } from "framer-motion";
import Card from "@shared/components/Dashboard/Card";

export default function TodayCommunication({ data }) {
  return (
    <Card title="Today's communication" subtitle="Tuesday, December 1">
      <div className="space-y-4">
        {data.map((t, index) => (
          <motion.div
            key={t.title}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, delay: index * 0.06 }}
            whileHover={{ y: -2 }}
            className="flex gap-3"
          >
            <span className="text-xs text-gray-400 dark:text-gray-400 w-16 shrink-0">{t.time}</span>
            <div>
              <p className="text-sm font-medium text-gray-800 dark:text-gray-100">{t.icon} {t.title}</p>
              <p className="text-xs text-gray-400 dark:text-gray-400">{t.sub}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </Card>
  );
}