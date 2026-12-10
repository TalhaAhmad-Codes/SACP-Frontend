import { motion } from "framer-motion";
import Card from "@shared/components/Dashboard/Card";
import "../../Dashboard.css";

export default function StudentMessages({ data = [] }) {
  return (
    <Card
      title="Student messages"
      subtitle="All prioritized queries from your students"
      footer="View all messages →"
      className="h-full"
    >
      <div className="space-y-4">
        {data.map((m, index) => (
          <motion.div
            key={m.name}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, delay: index * 0.06 }}
            whileHover={{ y: -2 }}
            className="flex justify-between items-start"
          >
            <div className="flex gap-2">
              <span
                style={{ backgroundColor: "var(--color-dash-accent-rose)" }}
                className="w-2 h-2 rounded-full mt-1.5 shrink-0"
              />
              <div>
                <p className="text-sm font-medium text-primary-text">{m.name}</p>
                <p className="text-xs text-secondary-text">{m.msg}</p>
              </div>
            </div>
            <span className={`text-xs ${m.tagColor || "text-secondary-text"}`}>{m.tag}</span>
          </motion.div>
        ))}
      </div>
    </Card>
  );
}