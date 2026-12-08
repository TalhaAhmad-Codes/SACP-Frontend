import { Brain, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import { useState } from "react";
import { Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import { CountUpOnScroll } from "@shared/components/Dashboard/CountUpOnScroll";

const data = [
  { name: "Important", value: 400, fill: "#8b5cf6" },
  { name: "Low priority", value: 300, fill: "#3b82f6" },
  { name: "Spam", value: 300, fill: "#f59e0b" },
  { name: "Other", value: 200, fill: "#14b8a6" },
];

const ranges = ["monthly", "weekly", "daily"];

function AiMessageGraph() {
  const [range, setRange] = useState("monthly");
  const totalMessages = data.reduce((total, item) => total + item.value, 0);

  return (
    <section className="flex w-full min-w-0 flex-col rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition-all duration-300 hover:shadow-lg dark:border-slate-700 dark:bg-slate-800 sm:p-5">
      <header className="flex min-w-0 items-center gap-3">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-100 text-violet-600 dark:bg-violet-500/15 dark:text-violet-300">
          <Brain aria-hidden="true" size={20} />
        </span>
        <div className="min-w-0 flex-1">
          <h2 className="truncate text-sm font-bold text-slate-900 dark:text-slate-100 sm:text-base">
            AI Message Analysis
          </h2>
          <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
            Message priority breakdown
          </p>
        </div>
        <span className="hidden shrink-0 items-center gap-1 rounded-full bg-violet-50 px-2.5 py-1 text-[11px] font-semibold text-violet-700 dark:bg-violet-500/15 dark:text-violet-200 sm:flex">
          <Sparkles aria-hidden="true" size={12} />
          AI insights
        </span>
      </header>

      <div className="mt-4 flex items-center justify-between gap-2">
        <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
          Time range
        </span>
        <div
          aria-label="Message analysis time range"
          className="flex items-center rounded-lg bg-slate-100 p-1 dark:bg-slate-700/70"
          role="group"
        >
          {ranges.map((option) => (
            <button
              key={option}
              type="button"
              aria-pressed={range === option}
              onClick={() => setRange(option)}
              className={`rounded-md px-2 py-1 text-[11px] font-semibold capitalize transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-violet-500 ${
                range === option
                  ? "bg-white text-violet-700 shadow-sm dark:bg-slate-600 dark:text-violet-200"
                  : "text-slate-500 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white"
              }`}
            >
              {option}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-2 min-w-0 flex-1">
        <motion.div
          aria-label={`Message analysis chart, ${totalMessages.toLocaleString()} messages`}
          className="relative h-52 min-w-0"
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
                    <div className="rounded-lg border border-slate-200 bg-white px-3 py-2 shadow-lg dark:border-slate-600 dark:bg-slate-900">
                      <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                        {item.name}
                      </p>
                      <p className="text-sm font-bold text-slate-900 dark:text-slate-100">
                        {item.value.toLocaleString()} messages
                      </p>
                    </div>
                  );
                }}
              />
            </PieChart>
          </ResponsiveContainer>
          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
            <CountUpOnScroll
              target={totalMessages}
              duration={1400}
              className="text-xl font-bold tracking-tight text-slate-900 dark:text-slate-100"
            />
            <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
              messages
            </span>
          </div>
        </motion.div>

        <div className="mt-1 grid grid-cols-1 gap-2">
          {data.map((item, index) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, delay: index * 0.06 }}
              whileHover={{ y: -2 }}
              className="flex w-full items-center justify-between gap-2 rounded-lg border border-slate-100 bg-slate-50/80 px-3 py-2.5 dark:border-slate-700 dark:bg-slate-700/40"
            >
              <span className="flex items-center gap-2">
                <span
                  aria-hidden="true"
                  className="h-2.5 w-2.5 shrink-0 rounded-full"
                  style={{ backgroundColor: item.fill }}
                />
                <span className="text-xs font-medium text-slate-600 dark:text-slate-300">
                  {item.name}
                </span>
              </span>
              <CountUpOnScroll
                target={item.value}
                duration={1400}
                delay={100 + index * 60}
                className="shrink-0 text-xs font-bold text-slate-900 dark:text-slate-100"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default AiMessageGraph;
