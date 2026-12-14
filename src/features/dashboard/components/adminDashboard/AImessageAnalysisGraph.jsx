// src/features/dashboard/components/adminDashboard/AImessageAnalysisGraph.jsx
import { Brain } from "lucide-react";
import { motion } from "framer-motion";
import { useState } from "react";
import { Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import { CountUpOnScroll } from "@shared/components/Dashboard/CountUpOnScroll";
import Card from "@shared/components/Dashboard/Card";

const data = [
  { name: "Important", value: 400, fill: "var(--color-dash-pie-important)" },
  { name: "Low priority", value: 300, fill: "var(--color-dash-pie-low)" },
  { name: "Spam", value: 300, fill: "var(--color-dash-pie-spam)" },
  { name: "Other", value: 200, fill: "var(--color-dash-pie-other)" },
];
const ranges = ["monthly", "weekly", "daily"];
const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 8 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.25, delay },
});

function AiMessageGraph() {
  const [range, setRange] = useState("monthly");
  const totalMessages = data.reduce((total, item) => total + item.value, 0);
  return (
    <Card
      title="AI Message Analysis"
      subtitle="Message priority breakdown"
      icon={Brain}
      iconColor="violet"
      badge="AI insights"
      className="flex w-full min-w-0 flex-col transition-all duration-300 hover:shadow-lg"
    >
      <div className="flex min-w-0 items-center justify-between gap-2">
        <span className="shrink-0 text-xs font-medium text-slate-500 dark:text-slate-400">
          Time range
        </span>
        <div
          aria-label="Message analysis time range"
          className="flex shrink-0 items-center rounded-lg bg-slate-100 p-1 dark:bg-slate-700/70"
          role="group"
        >
          {ranges.map((option) => (
            <button
              key={option}
              type="button"
              aria-pressed={range === option}
              onClick={() => setRange(option)}
              className={`whitespace-nowrap rounded-md px-2 py-1 text-label font-semibold capitalize transition-colors focus-visible:outline focus-visible:outline-violet-500 ${range === option ? "bg-white text-violet-700 shadow-sm dark:bg-slate-600 dark:text-violet-200" : "text-slate-500 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white"}`}
            >
              {option}
            </button>
          ))}
        </div>
      </div>
      <div className="mt-2 min-w-0 flex-1">
        <motion.div
          aria-label={`Message analysis chart, ${totalMessages.toLocaleString()} messages`}
          className="relative min-w-0"
          style={{ height: "var(--spacing-ai-message-chart-height)" }}
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.35, ease: "easeOut" }}
          role="img"
        >
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                innerRadius="62%"
                outerRadius="88%"
                paddingAngle={3}
                cornerRadius={4}
                stroke="none"
              />
              <Tooltip
                content={({ active, payload }) => {
                  if (!active || !payload?.length) return null;
                  const item = payload[0].payload;
                  return (
                    <Card className="px-3 py-2 shadow-lg">
                      <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                        {item.name}
                      </p>
                      <p className="text-sm font-bold text-slate-900 dark:text-slate-100">
                        {item.value.toLocaleString()} messages
                      </p>
                    </Card>
                  );
                }}
              />
            </PieChart>
          </ResponsiveContainer>
          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
            <CountUpOnScroll
              target={totalMessages}
              duration={1400}
              className="text-size-ai-message-total font-bold tracking-tight text-slate-900 dark:text-slate-100"
            />
            <span className="text-label font-medium text-slate-500 dark:text-slate-400">
              messages
            </span>
          </div>
        </motion.div>
        <div className="mt-1 grid min-w-0 grid-cols-1 gap-2">
          {data.map((item, index) => {
            const rowBg = {
              Important:
                "bg-ai-important-bg border-ai-important-border",
              "Low priority":
                "bg-ai-low-bg border-ai-low-border",
              Spam: "bg-ai-spam-bg border-ai-spam-border",
              Other:
                "bg-ai-other-bg border-ai-other-border",
            }[item.name];
            return (
              <motion.div
                key={item.name}
                {...fadeUp(index * 0.06)}
                whileHover={{ y: -2 }}
                className={`flex w-full min-w-0 items-center justify-between gap-2 rounded-lg border px-3 py-2.5 ${rowBg}`}
              >
                <span className="flex min-w-0 items-center gap-2">
                  <span
                    aria-hidden="true"
                    className="h-2.5 w-2.5 shrink-0 rounded-full"
                    style={{ backgroundColor: item.fill }}
                  />
                  <span className="truncate text-xs font-medium text-slate-600 dark:text-slate-300">
                    {item.name}
                  </span>
                </span>
                <CountUpOnScroll
                  target={item.value}
                  duration={1400}
                  delay={100 + index * 60}
                  className="shrink-0 whitespace-nowrap text-xs font-bold tabular-nums text-slate-900 dark:text-slate-100"
                />
              </motion.div>
            );
          })}
        </div>
      </div>
    </Card>
  );
}
export default AiMessageGraph;
