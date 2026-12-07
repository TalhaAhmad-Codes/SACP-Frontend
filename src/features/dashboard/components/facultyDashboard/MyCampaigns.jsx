import { motion } from "framer-motion";
import Card from "@shared/components/Dashboard/Card";

export default function MyCampaigns({ data }) {
  return (
    <Card title="My campaigns" subtitle="Your recent and scheduled communication" footer="Manage campaigns →">
      <div className="space-y-4">
        {data.map((c, index) => (
          <motion.div
            key={c.title}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, delay: index * 0.06 }}
            whileHover={{ y: -2 }}
            className="flex justify-between items-start"
          >
            <div><p className="text-sm font-medium text-gray-800 dark:text-gray-100">{c.title}</p><p className="text-xs text-gray-400 dark:text-gray-400">{c.sub}</p></div>
            <span className={`text-sidebar-caption px-2 py-0.5 rounded-full dark:bg-slate-700 dark:text-slate-100 ${c.color}`}>{c.status}</span>
          </motion.div>
        ))}
      </div>
    </Card>
  );
}