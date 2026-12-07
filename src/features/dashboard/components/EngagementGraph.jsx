import { useEffect, useMemo, useRef, useState } from "react";
import { RotateCcw } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  LabelList,
} from "recharts";
import {
  AUDIENCES,
  DATE_RANGES,
  DEGREES,
  DEPARTMENTS,
  SECTIONS,
  SEMESTERS,
  useEngagementStore,
} from "../store/useEngagementStore";
import ThemedSelect from "@shared/components/Dashboard/ThemedSelect";
import {
  DEPARTMENT_DEGREES_MAP,
  buildEngagementChartData,
  getDegreesForDepartment,
  normalizeDeptKey,
} from "../data/engagementData";
import { CountUpOnScroll, ScrollRevealCard } from "@shared/components/Dashboard/CountUpOnScroll";

const splitLabelLines = (text = "") => {
  const parenMatch = text.match(/^(.*?)\s*(\(.*\))$/);
  if (parenMatch && text.length > 18) {
    return [parenMatch[1], parenMatch[2]];
  }
  if (text.length > 24) {
    const words = text.split(" ");
    const mid = Math.ceil(words.length / 2);
    return [words.slice(0, mid).join(" "), words.slice(mid).join(" ")];
  }
  return [text];
};

const AdaptiveXTick = ({ x, y, payload, isDark }) => {
  const raw = String(payload?.value ?? "");
  const lines = splitLabelLines(raw);
  const fontSize = raw.length > 26 ? 9.5 : raw.length > 18 ? 10 : 11;
  const fill = isDark ? "#cbd5e1" : "#334155";

  return (
    <g transform={`translate(${x},${y})`}>
      {lines.map((line, idx) => (
        <text
          key={idx}
          x={0}
          y={0}
          dy={12 + idx * 12}
          textAnchor="middle"
          fill={fill}
          fontSize={fontSize}
          fontWeight={500}
        >
          {line}
        </text>
      ))}
    </g>
  );
};

const CustomTooltip = ({ active, payload, isDark }) => {
  if (!active || !payload?.length) return null;
  const item = payload[0].payload;
  const rate =
    item.totalSent > 0 ? ((item.seen / item.totalSent) * 100).toFixed(1) : "0.0";

  return (
    <div
      className={`rounded-xl border px-3.5 py-2.5 shadow-xl text-xs min-w-44 ${
        isDark
          ? "bg-slate-900 border-slate-700 text-slate-100"
          : "bg-white border-slate-200 text-slate-800"
      }`}
    >
      <div
        className={`flex items-center justify-between gap-2 border-b pb-1.5 mb-1.5 ${
          isDark ? "border-slate-700" : "border-slate-200"
        }`}
      >
        <span
          className={`font-semibold truncate ${
            isDark ? "text-white" : "text-slate-900"
          }`}
        >
          {item.name}
        </span>
        <span className="text-xs px-2 py-0.5 rounded-full bg-blue-50 text-blue-600 font-semibold">
          {item.badge}
        </span>
      </div>
      <div className="space-y-1">
        <div
          className={`flex justify-between ${
            isDark ? "text-slate-300" : "text-slate-600"
          }`}
        >
          <span>Total sent:</span>
          <span
            className={`font-semibold ${
              isDark ? "text-white" : "text-slate-900"
            }`}
          >
            {item.totalSent.toLocaleString()}
          </span>
        </div>
        <div className="flex justify-between text-blue-600">
          <span>Seen / read:</span>
          <span
            className={`font-semibold ${
              isDark ? "text-white" : "text-slate-900"
            }`}
          >
            {item.seen.toLocaleString()}
          </span>
        </div>
        <div
          className={`flex justify-between text-emerald-600 pt-1 border-t ${
            isDark ? "border-slate-800" : "border-slate-100"
          }`}
        >
          <span>Read rate:</span>
          <span className="font-bold">{rate}%</span>
        </div>
      </div>
    </div>
  );
};

const formatYAxisTick = (val) => {
  if (val >= 1000) {
    const k = val / 1000;
    return `${Number.isInteger(k) ? k : k.toFixed(1)}k`;
  }
  return String(val);
};

const EngagementGraph = ({
  role = "admin",
  facultyDepartment = "Computer Science",
  theme = "light",
}) => {
  const [domDark, setDomDark] = useState(() =>
    typeof document !== "undefined"
      ? document.documentElement.classList.contains("dark")
      : false
  );

  useEffect(() => {
    if (typeof document === "undefined") return;
    const root = document.documentElement;
    const syncTheme = () => setDomDark(root.classList.contains("dark"));
    syncTheme();

    const observer = new MutationObserver(syncTheme);
    observer.observe(root, { attributes: true, attributeFilter: ["class"] });
    return () => observer.disconnect();
  }, []);

  const isDark = theme === "dark" || domDark;

  const activeRole = useEngagementStore((s) => s.activeRole);
  const timeline = useEngagementStore((s) => s.timeline);
  const compareBy = useEngagementStore((s) => s.compareBy);
  const filters = useEngagementStore((s) => s.filters);
  const records = useEngagementStore((s) => s.records);
  const initForRole = useEngagementStore((s) => s.initForRole);
  const setTimeline = useEngagementStore((s) => s.setTimeline);
  const setCompareBy = useEngagementStore((s) => s.setCompareBy);
  const setFilter = useEngagementStore((s) => s.setFilter);
  const resetFilters = useEngagementStore((s) => s.resetFilters);

  const [isMobile, setIsMobile] = useState(
    typeof window !== "undefined" ? window.innerWidth < 768 : false
  );
  const chartScrollRef = useRef(null);
  const [scrollViewportWidth, setScrollViewportWidth] = useState(760);

  useEffect(() => {
    initForRole(role, facultyDepartment);
  }, [role, facultyDepartment, initForRole]);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    const el = chartScrollRef.current;
    if (!el) return;

    const updateWidth = () => setScrollViewportWidth(el.clientWidth || 760);
    updateWidth();

    if (typeof ResizeObserver !== "undefined") {
      const ro = new ResizeObserver(updateWidth);
      ro.observe(el);
      return () => ro.disconnect();
    }

    window.addEventListener("resize", updateWidth);
    return () => window.removeEventListener("resize", updateWidth);
  }, []);

  const effectiveRole = role === "faculty" ? "faculty" : activeRole;
  const allowAllDepartments =
    effectiveRole === "admin" && compareBy === "Department";
  const allowAllDegrees =
    effectiveRole === "admin" && compareBy === "Department";

  const departmentList = useMemo(
    () =>
      Array.from(
        new Set([
          ...(DEPARTMENTS || []),
          ...records.map((r) => r.department).filter(Boolean),
        ])
      ),
    [records]
  );

  const departmentOptions = useMemo(() => {
    if (effectiveRole === "faculty") {
      return [{ value: facultyDepartment, label: facultyDepartment }];
    }
    const items = departmentList.map((d) => ({ value: d, label: d }));
    return allowAllDepartments
      ? [
          {
            value: "ALL_DEPARTMENTS",
            label: `All ${departmentList.length || 5} departments`,
          },
          ...items,
        ]
      : items;
  }, [effectiveRole, facultyDepartment, departmentList, allowAllDepartments]);

  const selectedDepartment = useMemo(() => {
    if (effectiveRole === "faculty") return facultyDepartment;
    if (allowAllDepartments) return filters.department || "ALL_DEPARTMENTS";
    if (
      filters.department &&
      filters.department !== "ALL_DEPARTMENTS" &&
      departmentList.includes(filters.department)
    ) {
      return filters.department;
    }
    return departmentList[0] || "Computer Science";
  }, [
    effectiveRole,
    facultyDepartment,
    allowAllDepartments,
    filters.department,
    departmentList,
  ]);

  const availableDegreesForDept = useMemo(
    () => getDegreesForDepartment(selectedDepartment, records),
    [selectedDepartment, records]
  );

  const degreeOptions = useMemo(() => {
    const items = availableDegreesForDept.map((d) => ({ value: d, label: d }));
    return allowAllDegrees
      ? [{ value: "ALL_DEGREES", label: "All degrees" }, ...items]
      : items;
  }, [availableDegreesForDept, allowAllDegrees]);

  const selectedDegree = useMemo(() => {
    if (allowAllDegrees) return filters.degree || "ALL_DEGREES";
    if (filters.degree && availableDegreesForDept.includes(filters.degree)) {
      return filters.degree;
    }
    return availableDegreesForDept[0] || "";
  }, [allowAllDegrees, filters.degree, availableDegreesForDept]);

  useEffect(() => {
    if (effectiveRole !== "admin") return;

    if (!allowAllDepartments && filters.department !== selectedDepartment) {
      setFilter("department", selectedDepartment);
    }

    if (!allowAllDegrees && selectedDegree && filters.degree !== selectedDegree) {
      setFilter("degree", selectedDegree);
    } else if (
      allowAllDegrees &&
      filters.degree &&
      filters.degree !== "ALL_DEGREES" &&
      !availableDegreesForDept.includes(filters.degree)
    ) {
      setFilter("degree", "ALL_DEGREES");
    }
  }, [
    effectiveRole,
    allowAllDepartments,
    allowAllDegrees,
    filters.department,
    filters.degree,
    selectedDepartment,
    selectedDegree,
    availableDegreesForDept,
    setFilter,
  ]);

  const semesterOptions = useMemo(() => {
    if (effectiveRole === "admin" && compareBy === "Course") {
      return (SEMESTERS || []).map((s) => ({ value: s, label: s }));
    }
    return [
      { value: "ALL_SEMESTERS", label: "All semesters" },
      ...(SEMESTERS || []).map((s) => ({ value: s, label: s })),
    ];
  }, [effectiveRole, compareBy]);

  const courseOptions = useMemo(() => {
    const scoped = records.filter((item) => {
      if (effectiveRole === "faculty") {
        const semOk =
          !filters.semester ||
          filters.semester === "ALL_SEMESTERS" ||
          item.semester === filters.semester;
        const secOk =
          !filters.section ||
          filters.section === "ALL_SECTIONS" ||
          item.section === filters.section;
        return semOk && secOk;
      }
      const deptOk =
        !selectedDepartment ||
        selectedDepartment === "ALL_DEPARTMENTS" ||
        normalizeDeptKey(item.department) === normalizeDeptKey(selectedDepartment);
      const degOk =
        !selectedDegree ||
        selectedDegree === "ALL_DEGREES" ||
        item.degree === selectedDegree;
      const semOk =
        !filters.semester ||
        filters.semester === "ALL_SEMESTERS" ||
        item.semester === filters.semester;
      return deptOk && degOk && semOk;
    });

    return [
      {
        value: "ALL_COURSES",
        label:
          effectiveRole === "faculty"
            ? `All semester courses (${scoped.length})`
            : "All courses",
      },
      ...scoped.map((item) => ({
        value: item.course,
        label:
          effectiveRole === "faculty"
            ? `${item.code} — ${item.course} (${item.department})`
            : `${item.code} — ${item.course}`,
      })),
    ];
  }, [
    records,
    effectiveRole,
    selectedDepartment,
    selectedDegree,
    filters.semester,
    filters.section,
  ]);

  const sectionOptions = useMemo(
    () => [
      { value: "ALL_SECTIONS", label: "All sections" },
      ...(SECTIONS || []).map((sec) => ({ value: sec, label: sec })),
    ],
    []
  );

  const audienceOptions = useMemo(
    () => (AUDIENCES || []).map((a) => ({ value: a, label: a })),
    []
  );

  const dateRangeOptions = useMemo(
    () => (DATE_RANGES || []).map((d) => ({ value: d, label: d })),
    []
  );

  const allChartItems = useMemo(
    () =>
      buildEngagementChartData({
        records,
        filters,
        selectedDepartment,
        selectedDegree,
        effectiveRole,
        facultyDepartment,
        compareBy,
        timeline,
      }),
    [
      records,
      filters,
      selectedDepartment,
      selectedDegree,
      effectiveRole,
      facultyDepartment,
      compareBy,
      timeline,
    ]
  );

  const summary = useMemo(() => {
    const sent = allChartItems.reduce((sum, item) => sum + item.totalSent, 0);
    const read = allChartItems.reduce((sum, item) => sum + item.seen, 0);
    const rate = sent > 0 ? Number(((read / sent) * 100).toFixed(1)) : 0;
    return { sent, read, rate };
  }, [allChartItems]);

  const maxValue = useMemo(() => {
    if (!allChartItems.length) return 100;
    const peak = Math.max(...allChartItems.map((d) => d.totalSent));
    return Math.max(10, Math.ceil(peak * 1.18));
  }, [allChartItems]);

  const countKey = `${effectiveRole}-${timeline}-${compareBy}-${selectedDepartment}-${selectedDegree}-${JSON.stringify(
    filters
  )}`;

  const isCourseDisabled =
    (effectiveRole === "admin" &&
      (compareBy === "Department" || compareBy === "Semester")) ||
    (effectiveRole === "faculty" && compareBy === "Semester");

  const isDepartmentDisabled = effectiveRole === "faculty";

  const xAxisTitle =
    compareBy === "Department"
      ? "Departments"
      : compareBy === "Semester"
        ? "Semesters"
        : "Courses";

  const yAxisTitle = `${filters.audience || "All"} · Messages`;

  const maxLabelChars = useMemo(() => {
    if (!allChartItems.length) return 14;
    return Math.max(
      ...allChartItems.map((item) => String(item.name || "").length)
    );
  }, [allChartItems]);

  const perBarSlotWidth = useMemo(() => {
    const base = isMobile ? 136 : 160;
    return Math.min(240, Math.max(base, maxLabelChars * 7.8 + 48));
  }, [isMobile, maxLabelChars]);

  const availablePlotWidth = Math.max(280, scrollViewportWidth - 8);
  const naturalBarsWidth = allChartItems.length * perBarSlotWidth + 64;
  const chartInnerWidth = Math.max(availablePlotWidth, naturalBarsWidth);
  const needsHorizontalScroll = naturalBarsWidth > availablePlotWidth;

  const handleDepartmentChange = (opt) => {
    if (!opt) return;
    setFilter("department", opt.value);

    if (opt.value === "ALL_DEPARTMENTS") {
      setFilter("degree", "ALL_DEGREES");
      return;
    }

    const normDept = normalizeDeptKey(opt.value);
    const nextDegrees =
      DEPARTMENT_DEGREES_MAP[opt.value] ||
      DEPARTMENT_DEGREES_MAP[normDept] ||
      DEGREES ||
      [];
    setFilter("degree", allowAllDegrees ? "ALL_DEGREES" : nextDegrees[0] || "");
  };

  return (
    <ScrollRevealCard className="w-full min-w-0">
      <section className="card w-full min-w-0">
        {/* Top Header */}
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2
              className={`text-lg sm:text-xl font-bold tracking-tight ${
                isDark ? "text-white" : "text-primary-text"
              }`}
            >
              Engagement graph
            </h2>
            <p
              className={`text-xs mt-0.5 ${
                isDark ? "text-slate-400" : "text-secondary-text"
              }`}
            >
              {effectiveRole === "admin"
                ? `Total sent and seen/read messages by ${(
                    compareBy || "course"
                  ).toLowerCase()}`
                : "Total sent and seen/read messages for your students"}
            </p>
          </div>

          <motion.button
            type="button"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.96 }}
            onClick={resetFilters}
            className={`inline-flex items-center gap-1.5 text-xs font-medium transition-colors cursor-pointer ${
              isDark
                ? "text-slate-300 hover:text-white"
                : "text-secondary-text hover:text-primary-text-hover"
            }`}
          >
            <RotateCcw size={13} />
            Reset filters
          </motion.button>
        </div>

        {/* Timeline & Compare By */}
        <div className="flex flex-wrap items-center gap-6 mt-5">
          <div>
            <span
              className={`block text-xs font-medium mb-1.5 ${
                isDark ? "text-slate-400" : "text-secondary-text"
              }`}
            >
              Timeline
            </span>
            <div
              className={`inline-flex rounded-xl border p-1 ${
                isDark
                  ? "bg-slate-950 border-slate-800"
                  : "bg-slate-100 border-slate-200"
              }`}
            >
              {["Day", "Week", "Month", "Year"].map((t) => (
                <motion.button
                  key={t}
                  type="button"
                  whileTap={{ scale: 0.96 }}
                  onClick={() => setTimeline(t)}
                  className={`px-3.5 py-1.5 text-xs font-medium rounded-lg transition-all cursor-pointer ${
                    timeline === t
                      ? "bg-blue-600 text-white shadow-xs"
                      : isDark
                        ? "text-slate-400 hover:text-slate-200"
                        : "text-secondary-text hover:text-primary-text"
                  }`}
                >
                  {t}
                </motion.button>
              ))}
            </div>
          </div>

          <div>
            <span
              className={`block text-xs font-medium mb-1.5 ${
                isDark ? "text-slate-400" : "text-secondary-text"
              }`}
            >
              Compare by
            </span>
            <div
              className={`inline-flex rounded-xl border p-1 ${
                isDark
                  ? "bg-slate-950 border-slate-800"
                  : "bg-slate-100 border-slate-200"
              }`}
            >
              {(effectiveRole === "admin"
                ? ["Department", "Semester", "Course"]
                : ["Course", "Semester"]
              ).map((mode) => (
                <motion.button
                  key={mode}
                  type="button"
                  whileTap={{ scale: 0.96 }}
                  onClick={() => setCompareBy(mode)}
                  className={`px-4 py-1.5 text-xs font-medium rounded-lg transition-all cursor-pointer ${
                    compareBy === mode
                      ? "bg-blue-600 text-white shadow-xs"
                      : isDark
                        ? "text-slate-400 hover:text-slate-200"
                        : "text-secondary-text hover:text-primary-text"
                  }`}
                >
                  {mode}
                </motion.button>
              ))}
            </div>
          </div>
        </div>

        {/* Filter Row 1 */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 mt-4">
          <ThemedSelect
            label="Department"
            isDark={isDark}
            isDisabled={isDepartmentDisabled}
            showLockWhenDisabled
            options={departmentOptions}
            value={
              departmentOptions.find((o) => o.value === selectedDepartment) ||
              departmentOptions[0] ||
              null
            }
            onChange={handleDepartmentChange}
          />

          {effectiveRole === "admin" && (
            <ThemedSelect
              label="Degree"
              isDark={isDark}
              options={degreeOptions}
              value={
                degreeOptions.find((o) => o.value === selectedDegree) ||
                degreeOptions[0] ||
                null
              }
              onChange={(opt) => opt && setFilter("degree", opt.value)}
            />
          )}

          <ThemedSelect
            label="Semester"
            isDark={isDark}
            options={semesterOptions}
            value={
              semesterOptions.find(
                (o) => o.value === (filters.semester || "ALL_SEMESTERS")
              ) || null
            }
            onChange={(opt) => opt && setFilter("semester", opt.value)}
          />
        </div>

        {/* Filter Row 2 */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 mt-3.5">
          <ThemedSelect
            label={effectiveRole === "faculty" ? "Assigned course" : "Course"}
            isDark={isDark}
            isDisabled={isCourseDisabled}
            placeholder={
              isCourseDisabled ? "Disabled in this mode" : "Select course"
            }
            options={courseOptions}
            value={
              isCourseDisabled
                ? { value: "ALL_COURSES", label: "Disabled for this comparison" }
                : courseOptions.find(
                    (o) => o.value === (filters.course || "ALL_COURSES")
                  ) || null
            }
            onChange={(opt) => opt && setFilter("course", opt.value)}
          />

          {effectiveRole === "admin" ? (
            <ThemedSelect
              label="Audience"
              isDark={isDark}
              options={audienceOptions}
              value={
                audienceOptions.find((o) => o.value === filters.audience) ||
                audienceOptions[0] ||
                null
              }
              onChange={(opt) => opt && setFilter("audience", opt.value)}
            />
          ) : (
            <ThemedSelect
              label="Class / section"
              isDark={isDark}
              options={sectionOptions}
              value={
                sectionOptions.find(
                  (o) => o.value === (filters.section || "ALL_SECTIONS")
                ) || null
              }
              onChange={(opt) => opt && setFilter("section", opt.value)}
            />
          )}

          <ThemedSelect
            label="Date range"
            isDark={isDark}
            options={dateRangeOptions}
            value={
              dateRangeOptions.find((o) => o.value === filters.dateRange) ||
              dateRangeOptions[0] ||
              null
            }
            onChange={(opt) => opt && setFilter("dateRange", opt.value)}
          />
        </div>

        <p className="text-xs mt-2 text-muted-text">
          {effectiveRole === "admin"
            ? "These filters apply to engagement only."
            : "Only students enrolled in your assigned courses."}
        </p>

        {/* Summary Strip */}
        <motion.div
          layout
          transition={{ duration: 0.25 }}
          className={`grid grid-cols-1 sm:grid-cols-3 gap-4 mt-4 rounded-xl border px-5 py-4 ${
            isDark
              ? "border-slate-800 bg-slate-950"
              : "border-card-border bg-slate-50"
          }`}
        >
          <div>
            <p
              className={`text-xl sm:text-2xl font-bold tabular-nums ${
                isDark ? "text-white" : "text-primary-text"
              }`}
            >
              <CountUpOnScroll
                target={summary.sent}
                duration={650}
                resetKey={countKey}
              />
            </p>
            <p
              className={`text-xs mt-0.5 ${
                isDark ? "text-slate-400" : "text-secondary-text"
              }`}
            >
              Messages sent
            </p>
          </div>
          <div
            className={`sm:border-l sm:pl-5 pt-2 sm:pt-0 border-t sm:border-t-0 ${
              isDark ? "border-slate-800" : "border-card-border"
            }`}
          >
            <p
              className={`text-xl sm:text-2xl font-bold tabular-nums ${
                isDark ? "text-white" : "text-primary-text"
              }`}
            >
              <CountUpOnScroll
                target={summary.read}
                duration={650}
                resetKey={countKey}
              />
            </p>
            <p
              className={`text-xs mt-0.5 ${
                isDark ? "text-slate-400" : "text-secondary-text"
              }`}
            >
              Messages read
            </p>
          </div>
          <div
            className={`sm:border-l sm:pl-5 pt-2 sm:pt-0 border-t sm:border-t-0 ${
              isDark ? "border-slate-800" : "border-card-border"
            }`}
          >
            <p className="text-xl sm:text-2xl font-bold text-emerald-600 tabular-nums">
              <CountUpOnScroll
                target={summary.rate}
                decimals={1}
                suffix="%"
                duration={650}
                resetKey={countKey}
              />
            </p>
            <p
              className={`text-xs mt-0.5 ${
                isDark ? "text-slate-400" : "text-secondary-text"
              }`}
            >
              Read rate
            </p>
          </div>
        </motion.div>

        {/* Legend */}
        <div
          className={`flex flex-wrap items-center gap-5 text-xs mt-5 mb-2 ${
            isDark ? "text-slate-300" : "text-secondary-text"
          }`}
        >
          <span className="inline-flex items-center gap-2">
            <span
              className={`w-3.5 h-3.5 rounded-xs border inline-block ${
                isDark
                  ? "border-slate-500 bg-slate-800"
                  : "border-slate-400 bg-slate-100"
              }`}
            />
            Total sent (unread remainder)
          </span>
          <span className="inline-flex items-center gap-2">
            <span className="w-3.5 h-3.5 rounded-xs bg-blue-600 inline-block" />
            Seen / read
          </span>
        </div>

        {/* Chart Area */}
        <div
          className={`mt-1 w-full rounded-xl border px-2 sm:px-4 pt-4 pb-2 ${
            isDark
              ? "border-slate-800 bg-slate-950"
              : "border-card-border bg-slate-50"
          }`}
        >
          <AnimatePresence mode="wait">
            {allChartItems.length === 0 ? (
              <motion.div
                key="empty-state"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22 }}
                className="h-80 flex flex-col items-center justify-center text-center px-4"
              >
                <p
                  className={`text-sm font-semibold ${
                    isDark ? "text-slate-200" : "text-primary-text"
                  }`}
                >
                  No data available for this selection
                </p>
                <p
                  className={`text-xs mt-1 ${
                    isDark ? "text-slate-400" : "text-secondary-text"
                  }`}
                >
                  Try changing the department, degree, semester, or audience
                  filter.
                </p>
              </motion.div>
            ) : (
              <motion.div
                key={`chart-${countKey}`}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.28, ease: "easeOut" }}
              >
                <div className="flex items-stretch h-88 w-full">
                  {/* Pinned Left Y-Axis Title */}
                  <div className="w-6 shrink-0 flex items-center justify-center select-none">
                    <span
                      style={{
                        writingMode: "vertical-rl",
                        transform: "rotate(180deg)",
                      }}
                      className={`text-xs font-medium tracking-wide whitespace-nowrap ${
                        isDark ? "text-slate-400" : "text-secondary-text"
                      }`}
                    >
                      {yAxisTitle}
                    </span>
                  </div>

                  {/* Full-Width Scrollable Plot Area */}
                  <div
                    ref={chartScrollRef}
                    className="flex-1 min-w-0 w-full h-full overflow-x-auto overflow-y-hidden scrollbar-themed"
                  >
                    <div
                      style={{ width: `${chartInnerWidth}px`, height: "100%" }}
                    >
                      <BarChart
                        width={chartInnerWidth}
                        height={346}
                        data={allChartItems}
                        margin={{ top: 24, right: 20, left: 4, bottom: 34 }}
                        barCategoryGap="36%"
                      >
                        <CartesianGrid
                          stroke={
                            isDark
                              ? "rgba(51, 65, 85, 0.35)"
                              : "rgba(148, 163, 184, 0.35)"
                          }
                          vertical={false}
                        />
                        <XAxis
                          dataKey="name"
                          axisLine={{
                            stroke: isDark
                              ? "rgba(51, 65, 85, 0.55)"
                              : "#cbd5e1",
                          }}
                          tickLine={false}
                          interval={0}
                          height={42}
                          tick={<AdaptiveXTick isDark={isDark} />}
                        />
                        <YAxis
                          domain={[0, maxValue]}
                          tickFormatter={formatYAxisTick}
                          axisLine={false}
                          tickLine={false}
                          tick={{
                            fill: isDark ? "#94a3b8" : "#64748b",
                            fontSize: 11,
                          }}
                          width={42}
                        />
                        <Tooltip
                          content={<CustomTooltip isDark={isDark} />}
                          cursor={{
                            fill: isDark
                              ? "rgba(255, 255, 255, 0.03)"
                              : "rgba(15, 23, 42, 0.04)",
                          }}
                        />

                        {/* Bottom Stack: Seen / Read */}
                        <Bar
                          dataKey="seen"
                          stackId="engagement"
                          fill="#2563eb"
                          barSize={52}
                          radius={[6, 6, 6, 6]}
                          isAnimationActive={true}
                        >
                          <LabelList
                            dataKey="seen"
                            position="insideBottom"
                            formatter={(val) =>
                              val > 0 ? Number(val).toLocaleString() : ""
                            }
                            fill="#ffffff"
                            fontSize={11}
                            fontWeight={700}
                          />
                        </Bar>

                        {/* Top Stack: Unread Remainder (Completes Total Sent Bar) */}
                        <Bar
                          dataKey="unread"
                          stackId="engagement"
                          fill={isDark ? "rgba(30, 41, 59, 0.65)" : "#f1f5f9"}
                          stroke={isDark ? "#475569" : "#94a3b8"}
                          strokeWidth={1.3}
                          barSize={52}
                          radius={[6, 6, 0, 0]}
                          isAnimationActive={true}
                        >
                          <LabelList
                            dataKey="totalSent"
                            position="top"
                            formatter={(val) => Number(val).toLocaleString()}
                            fill={isDark ? "#cbd5e1" : "#334155"}
                            fontSize={11}
                            fontWeight={600}
                          />
                        </Bar>
                      </BarChart>
                    </div>
                  </div>
                </div>

                {/* Centered X-Axis Label */}
                <div className="flex items-center justify-between px-6 pt-1">
                  <span className="text-xs text-muted-text">
                    {needsHorizontalScroll
                      ? "Scroll horizontally to view all bars"
                      : ""}
                  </span>
                  <span
                    className={`text-xs font-medium ${
                      isDark ? "text-slate-400" : "text-secondary-text"
                    }`}
                  >
                    {xAxisTitle}
                  </span>
                  <span className="w-24 hidden sm:inline-block" />
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Footer Note */}
        <div
          className={`flex flex-wrap items-center justify-between gap-2 text-xs border-t pt-3 mt-4 ${
            isDark
              ? "text-slate-400 border-slate-800"
              : "text-secondary-text border-card-border"
          }`}
        >
          <span>
            Full bar = total sent · Filled portion = seen/read ·{" "}
            {effectiveRole === "admin"
              ? `${allChartItems.length} ${xAxisTitle.toLowerCase()} shown`
              : `Only your students (${allChartItems.length} ${xAxisTitle.toLowerCase()})`}
          </span>
          <span>
            {effectiveRole === "admin"
              ? "Admin view"
              : `Faculty view (${facultyDepartment})`}
          </span>
        </div>
      </section>
    </ScrollRevealCard>
  );
};

export default EngagementGraph;