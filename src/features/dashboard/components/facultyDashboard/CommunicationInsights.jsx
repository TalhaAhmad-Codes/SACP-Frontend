import { motion } from "framer-motion";
import Card from "@shared/components/Dashboard/Card";

export default function CommunicationInsights({ data }) {
  return (
    <Card title="Communication insights" subtitle="Students who may need your attention">
      <div className="space-y-3">
        {data.map((ins, index) => (
          <motion.div
            key={ins.title}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, delay: index * 0.06 }}
            whileHover={{ y: -2 }}
            className={`flex gap-3 p-3 rounded-xl dark:bg-slate-700 dark:text-slate-100 ${ins.color}`}
          >
            <span>{ins.icon}</span>
            <div>
              <p className="text-sm font-semibold">{ins.title}</p>
              <p className="text-xs opacity-80">{ins.sub}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </Card>
  );
}