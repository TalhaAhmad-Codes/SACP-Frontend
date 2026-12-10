import { motion } from "framer-motion";
import Card from "@shared/components/Dashboard/Card";
import "../../Dashboard.css";

export default function CommunicationInsights({ data = [] }) {
  return (
    <Card
      title="Communication insights"
      subtitle="Students who may need your attention"
      className="h-full"
    >
      <div className="space-y-3">
        {data.map((ins, index) => (
          <motion.div
            key={ins.title}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, delay: index * 0.06 }}
            whileHover={{ y: -2 }}
            style={{
              backgroundColor: "var(--color-dash-surface-subtle)",
              borderColor: "var(--color-dash-border-subtle)",
            }}
            className={`flex gap-3 p-3 rounded-xl border text-primary-text ${ins.color || ""}`}
          >
            <span>{ins.icon}</span>
            <div>
              <p className="text-sm font-semibold">{ins.title}</p>
              <p className="text-xs text-secondary-text opacity-90">{ins.sub}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </Card>
  );
}