import { DEGREES } from "../store/useEngagementStore";

export const TIMELINE_MULTIPLIER = {
  Day: 0.2,
  Week: 0.55,
  Month: 1,
  Year: 11.5,
};

export const DEPARTMENT_DEGREES_MAP = {
  "Computer Science": [
    "ADP CS",
    "BSCS",
    "BS Software Engineering",
    "BS Information Technology",
    "MS Computer Science",
  ],
  CS: [
    "ADP CS",
    "BSCS",
    "BS Software Engineering",
    "BS Information Technology",
    "MS Computer Science",
  ],
  Business: ["BBA", "ADP Business", "MBA"],
  Economics: ["BS Economics", "MSc Economics"],
  "Software Engineering": ["BS Software Engineering", "ADP Software Engineering"],
  Mathematics: ["BS Mathematics", "MSc Mathematics"],
};

export const normalizeDeptKey = (dept = "") => {
  const trimmed = String(dept).trim();
  if (
    trimmed.toLowerCase() === "cs" ||
    trimmed.toLowerCase() === "computer science"
  ) {
    return "Computer Science";
  }
  return trimmed;
};

export const getDegreesForDepartment = (selectedDepartment, records = []) => {
  const normDept = normalizeDeptKey(selectedDepartment);

  const fromRecords = records
    .filter((r) => {
      if (!selectedDepartment || selectedDepartment === "ALL_DEPARTMENTS") {
        return true;
      }
      return (
        normalizeDeptKey(r.department) === normDept ||
        String(r.department || "").toLowerCase() ===
          String(selectedDepartment).toLowerCase()
      );
    })
    .map((r) => r.degree)
    .filter(Boolean);

  const mapped =
    selectedDepartment && selectedDepartment !== "ALL_DEPARTMENTS"
      ? DEPARTMENT_DEGREES_MAP[selectedDepartment] ||
        DEPARTMENT_DEGREES_MAP[normDept] ||
        []
      : DEGREES || [];

  const merged = Array.from(new Set([...mapped, ...fromRecords]));
  return merged.length > 0 ? merged : DEGREES || [];
};

export const buildEngagementChartData = ({
  records,
  filters,
  selectedDepartment,
  selectedDegree,
  effectiveRole,
  facultyDepartment,
  compareBy,
  timeline,
}) => {
  const multiplier = TIMELINE_MULTIPLIER[timeline] ?? 1;

  const matched = records.filter((item) => {
    const audienceOk = !filters.audience || item.audience === filters.audience;

    if (effectiveRole === "admin") {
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
      const courseOk =
        compareBy !== "Course" ||
        !filters.course ||
        filters.course === "ALL_COURSES" ||
        item.course === filters.course;
      return audienceOk && deptOk && degOk && semOk && courseOk;
    }

    if (compareBy === "Semester") {
      const semOk =
        !filters.semester ||
        filters.semester === "ALL_SEMESTERS" ||
        item.semester === filters.semester;
      const secOk =
        !filters.section ||
        filters.section === "ALL_SECTIONS" ||
        item.section === filters.section;
      return audienceOk && semOk && secOk;
    }

    const deptOk =
      normalizeDeptKey(item.department) === normalizeDeptKey(facultyDepartment);
    const semOk =
      !filters.semester ||
      filters.semester === "ALL_SEMESTERS" ||
      item.semester === filters.semester;
    const courseOk =
      !filters.course ||
      filters.course === "ALL_COURSES" ||
      item.course === filters.course;
    const secOk =
      !filters.section ||
      filters.section === "ALL_SECTIONS" ||
      item.section === filters.section;
    return audienceOk && deptOk && semOk && courseOk && secOk;
  });

  if (!matched.length) return [];

  const scaled = matched.map((item) => {
    const rawSent = Math.max(0, Number(item.totalSent || 0));
    const rawSeen = Math.max(0, Number(item.seen || 0));
    const totalSent = Math.round(rawSent * multiplier);
    const seen = Math.min(totalSent, Math.round(rawSeen * multiplier));
    const unread = Math.max(0, totalSent - seen);
    return { ...item, totalSent, seen, unread };
  });

  if (compareBy === "Department") {
    const grouped = new Map();
    scaled.forEach((row) => {
      const current = grouped.get(row.department) || {
        name: row.department,
        badge: row.department,
        totalSent: 0,
        seen: 0,
        unread: 0,
      };
      current.totalSent += row.totalSent;
      current.seen += row.seen;
      current.unread += row.unread;
      grouped.set(row.department, current);
    });
    return Array.from(grouped.values());
  }

  if (compareBy === "Semester") {
    const grouped = new Map();
    scaled.forEach((row) => {
      const key =
        effectiveRole === "faculty"
          ? `${row.semester} (${row.department})`
          : row.semester;
      const current = grouped.get(key) || {
        name: key,
        badge: row.department,
        totalSent: 0,
        seen: 0,
        unread: 0,
      };
      current.totalSent += row.totalSent;
      current.seen += row.seen;
      current.unread += row.unread;
      grouped.set(key, current);
    });
    return Array.from(grouped.values());
  }

  return scaled.map((row) => ({
    name: row.course,
    badge: row.code,
    totalSent: row.totalSent,
    seen: row.seen,
    unread: row.unread,
  }));
};