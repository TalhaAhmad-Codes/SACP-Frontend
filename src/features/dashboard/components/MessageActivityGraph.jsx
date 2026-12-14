// src/features/dashboard/components/MessageActivityGraph.jsx
import { useEffect, useMemo, useState } from "react";
import { Activity } from "lucide-react";
import { AnimatePresence, motion, MotionConfig } from "framer-motion";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import Card from "@shared/components/Dashboard/Card";
import {
  ACTIVITY_RANGES,
  useMessageActivityStore,
} from "../store/useMessageActivityStore";

const formatYAxis = (value) => {
  if (value === 0) return "0k";
  if (value >= 1000) {
    const k = value / 1000;
    return `${Number.isInteger(k) ? k : k.toFixed(1)}k`;
  }
  return String(value);
};
const CustomActivityTooltip = ({ active, payload, isDark }) => {
  if (!active || !payload?.length) return null;
  const item = payload[0].payload;
  return (
    <Card className="px-3.5 py-2 shadow-lg text-xs">
      <p
        className={`font-semibold mb-1 ${isDark ? "text-white" : "text-slate-900"}`}
      >
        {item.label}
      </p>
      <div className="flex items-center justify-between gap-4">
        <span className={isDark ? "text-slate-400" : "text-slate-500"}>
          Messages sent
        </span>
        <span className="font-semibold text-blue-600 tabular-nums">
          {Number(item.sent).toLocaleString()}
        </span>
      </div>
    </Card>
  );
};

const MessageActivityGraph = ({
  role = "admin",
  facultyDepartment = "Computer Science",
  theme = "light",
}) => {
  const [domDark, setDomDark] = useState(() =>
    typeof document !== "undefined"
      ? document.documentElement.classList.contains("dark")
      : false,
  );
  useEffect(() => {
    const root = document.documentElement;
    const syncTheme = () => setDomDark(root.classList.contains("dark"));
    syncTheme();
    const observer = new MutationObserver(syncTheme);
    observer.observe(root, { attributes: true, attributeFilter: ["class"] });
    return () => observer.disconnect();
  }, []);
  const isDark = theme === "dark" || domDark;
  const activeRole = useMessageActivityStore((s) => s.role);
  // const activeDept = useMessageActivityStore((s) => s.department);
  const range = useMessageActivityStore((s) => s.range);
  const setRoleContext = useMessageActivityStore((s) => s.setRoleContext);
  const setRange = useMessageActivityStore((s) => s.setRange);
  const getCurrentDataset = useMessageActivityStore((s) => s.getCurrentDataset);
  useEffect(() => {
    setRoleContext(role, facultyDepartment);
  }, [role, facultyDepartment, setRoleContext]);
  const effectiveRole = role === "faculty" ? "faculty" : activeRole;
  const dataset = useMemo(
    () => getCurrentDataset(),
    [getCurrentDataset],
  );
  const points = useMemo(() => dataset?.points || [], [dataset]);
  const totalSent = useMemo(
    () => points.reduce((sum, p) => sum + Number(p.sent || 0), 0),
    [points],
  );
  const maxY = useMemo(() => {
    if (!points.length) return 6000;
    const peak = Math.max(...points.map((p) => Number(p.sent || 0)));
    if (peak <= 1200) return 1200;
    return Math.ceil(peak / 2000) * 2000;
  }, [points]);
  const tickLabels = useMemo(() => {
    if (points.length <= 3) return points.map((p) => p.label);
    return [
      points[0].label,
      points[Math.floor((points.length - 1) / 2)].label,
      points[points.length - 1].label,
    ];
  }, [points]);
  const cycleRange = () => {
    const idx = ACTIVITY_RANGES.indexOf(range);
    setRange(ACTIVITY_RANGES[(idx + 1) % ACTIVITY_RANGES.length]);
  };

  return (
    <MotionConfig reducedMotion="user">
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: "easeOut" }}
        className="w-full min-w-0"
      >
        <Card
          title="Message activity"
          subtitle={
            <>
              {effectiveRole === "faculty"
                ? `Messages sent in ${facultyDepartment} over the ${range.toLowerCase()} · `
                : `Messages sent over the ${range.toLowerCase()} · `}
              <span className="font-medium tabular-nums">
                {totalSent.toLocaleString()}
              </span>{" "}
              total
            </>
          }
          icon={Activity}
          iconColor="blue"
          headerAction={
            <motion.button
              type="button"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.96 }}
              onClick={cycleRange}
              title="Click to switch date range"
              className={`shrink-0 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${isDark ? "bg-blue-950 text-blue-300 hover:bg-blue-900" : "bg-blue-50 text-blue-600 hover:bg-blue-100"}`}
            >
              {range}
            </motion.button>
          }
          footer={
            <motion.div
              layout
              className="pt-2 flex items-center justify-between gap-4 text-xs font-normal"
            >
              <span
                className={`inline-flex items-center gap-2 ${isDark ? "text-slate-400" : "text-secondary-text"}`}
              >
                <span className="w-2.5 h-2.5 rounded-full bg-blue-600 inline-block" />
                {effectiveRole === "faculty"
                  ? `Messages sent (${facultyDepartment})`
                  : "Messages sent"}
              </span>
              <span className="font-semibold text-emerald-600 tabular-nums">
                {dataset.responseRate}% response rate
              </span>
            </motion.div>
          }
          className="w-full min-w-0"
        >
          <div
            className="mt-2 w-full min-w-0"
            style={{ height: "var(--spacing-message-chart-height)" }}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={`${effectiveRole}-${facultyDepartment}-${range}`}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.25, ease: "easeOut" }}
                className="w-full h-full"
              >
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart
                    data={points}
                    margin={{ top: 10, right: 8, left: -16, bottom: 4 }}
                  >
                    <defs>
                      <linearGradient
                        id="messageActivityFill"
                        x1="0"
                        y1="0"
                        x2="0"
                        y2="1"
                      >
                        <stop
                          offset="0%"
                          stopColor="var(--color-brand)"
                          stopOpacity={isDark ? 0.28 : 0.14}
                        />
                        <stop
                          offset="100%"
                          stopColor="var(--color-brand)"
                          stopOpacity={0.01}
                        />
                      </linearGradient>
                    </defs>
                    <CartesianGrid
                      stroke="var(--color-dashboard-chart-grid-activity)"
                      vertical={false}
                    />
                    <XAxis
                      dataKey="label"
                      ticks={tickLabels}
                      axisLine={false}
                      tickLine={false}
                      padding={{ left: 6, right: 6 }}
                      tick={({ x, y, payload }) => {
                        const textAnchor =
                          payload.value === tickLabels[0]
                            ? "start"
                            : payload.value ===
                                tickLabels[tickLabels.length - 1]
                              ? "end"
                              : "middle";
                        return (
                          <text
                            x={x}
                            y={y + 14}
                            textAnchor={textAnchor}
                            fill="var(--color-dashboard-chart-y-tick)"
                            fontSize="var(--text-size-dashboard-chart-tick)"
                            fontWeight={500}
                          >
                            {payload.value}
                          </text>
                        );
                      }}
                    />
                    <YAxis
                      domain={[0, maxY]}
                      ticks={[
                        0,
                        Math.round(maxY / 3),
                        Math.round((maxY * 2) / 3),
                        maxY,
                      ]}
                      tickFormatter={formatYAxis}
                      axisLine={false}
                      tickLine={false}
                      tick={{
                        fill: "var(--color-dashboard-chart-y-tick)",
                        fontSize: "var(--text-size-dashboard-chart-tick)",
                      }}
                      width={44}
                    />
                    <Tooltip
                      content={<CustomActivityTooltip isDark={isDark} />}
                      cursor={{
                        stroke: "var(--color-dashboard-chart-tooltip-cursor)",
                        strokeWidth: 1,
                      }}
                    />
                    <Area
                      type="linear"
                      dataKey="sent"
                      stroke="var(--color-brand)"
                      strokeWidth={2}
                      fill="url(#messageActivityFill)"
                      activeDot={{
                        r: 4,
                        fill: "var(--color-brand)",
                        stroke: "var(--color-text-inverse)",
                        strokeWidth: 1.5,
                      }}
                      isAnimationActive={true}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </motion.div>
            </AnimatePresence>
          </div>
        </Card>
      </motion.div>
    </MotionConfig>
  );
};
export default MessageActivityGraph;
