import { create } from "zustand";

export const ACTIVITY_RANGES = ["Last 7 days", "Last 30 days", "Last 90 days"];

const ADMIN_SERIES = {
  "Last 7 days": {
    responseRate: 86.8,
    points: [
      { label: "Nov 29", sent: 1940 },
      { label: "Nov 30", sent: 2180 },
      { label: "Dec 01", sent: 2050 },
      { label: "Dec 02", sent: 2490 },
      { label: "Dec 03", sent: 2360 },
      { label: "Dec 04", sent: 2740 },
      { label: "Dec 05", sent: 2610 },
    ],
  },
  "Last 30 days": {
    responseRate: 84.6,
    points: [
      { label: "Nov 02", sent: 1250 },
      { label: "Nov 04", sent: 1720 },
      { label: "Nov 06", sent: 1380 },
      { label: "Nov 08", sent: 2540 },
      { label: "Nov 10", sent: 1860 },
      { label: "Nov 12", sent: 2840 },
      { label: "Nov 14", sent: 2360 },
      { label: "Nov 16", sent: 1980 },
      { label: "Nov 18", sent: 3320 },
      { label: "Nov 20", sent: 2740 },
      { label: "Nov 22", sent: 3510 },
      { label: "Nov 24", sent: 2820 },
      { label: "Nov 26", sent: 3960 },
      { label: "Nov 28", sent: 3420 },
      { label: "Nov 30", sent: 4580 },
      { label: "Dec 01", sent: 3690 },
      { label: "Dec 02", sent: 4050 },
      { label: "Dec 03", sent: 3780 },
      { label: "Dec 04", sent: 4920 },
      { label: "Dec 05", sent: 4610 },
    ],
  },
  "Last 90 days": {
    responseRate: 83.2,
    points: [
      { label: "Sep 06", sent: 2420 },
      { label: "Sep 16", sent: 2980 },
      { label: "Sep 26", sent: 2710 },
      { label: "Oct 06", sent: 3460 },
      { label: "Oct 16", sent: 3210 },
      { label: "Oct 26", sent: 3920 },
      { label: "Nov 05", sent: 3680 },
      { label: "Nov 15", sent: 4250 },
      { label: "Nov 25", sent: 4620 },
      { label: "Dec 05", sent: 4910 },
    ],
  },
};

const FACULTY_SERIES_BY_RANGE = {
  "Last 7 days": {
    responseRate: 88.4,
    basePoints: [
      { label: "Nov 29", sent: 420 },
      { label: "Nov 30", sent: 485 },
      { label: "Dec 01", sent: 450 },
      { label: "Dec 02", sent: 560 },
      { label: "Dec 03", sent: 515 },
      { label: "Dec 04", sent: 610 },
      { label: "Dec 05", sent: 590 },
    ],
  },
  "Last 30 days": {
    responseRate: 86.5,
    basePoints: [
      { label: "Nov 02", sent: 310 },
      { label: "Nov 04", sent: 410 },
      { label: "Nov 06", sent: 345 },
      { label: "Nov 08", sent: 580 },
      { label: "Nov 10", sent: 440 },
      { label: "Nov 12", sent: 640 },
      { label: "Nov 14", sent: 530 },
      { label: "Nov 16", sent: 470 },
      { label: "Nov 18", sent: 720 },
      { label: "Nov 20", sent: 615 },
      { label: "Nov 22", sent: 760 },
      { label: "Nov 24", sent: 630 },
      { label: "Nov 26", sent: 840 },
      { label: "Nov 28", sent: 745 },
      { label: "Nov 30", sent: 920 },
      { label: "Dec 01", sent: 790 },
      { label: "Dec 02", sent: 860 },
      { label: "Dec 03", sent: 810 },
      { label: "Dec 04", sent: 980 },
      { label: "Dec 05", sent: 935 },
    ],
  },
  "Last 90 days": {
    responseRate: 85.1,
    basePoints: [
      { label: "Sep 06", sent: 540 },
      { label: "Sep 16", sent: 630 },
      { label: "Sep 26", sent: 590 },
      { label: "Oct 06", sent: 710 },
      { label: "Oct 16", sent: 675 },
      { label: "Oct 26", sent: 790 },
      { label: "Nov 05", sent: 750 },
      { label: "Nov 15", sent: 860 },
      { label: "Nov 25", sent: 930 },
      { label: "Dec 05", sent: 990 },
    ],
  },
};

const DEPT_SCALE = {
  "Computer Science": 1.0,
  "Software Engineering": 0.92,
  Business: 0.85,
  Economics: 0.78,
  Mathematics: 0.74,
};

function buildFacultyDataset(range, department) {
  const bucket = FACULTY_SERIES_BY_RANGE[range] || FACULTY_SERIES_BY_RANGE["Last 30 days"];
  const scale = DEPT_SCALE[department] ?? 0.9;

  return {
    responseRate: bucket.responseRate,
    points: bucket.basePoints.map((pt) => ({
      label: pt.label,
      sent: Math.max(10, Math.round(pt.sent * scale)),
    })),
  };
}

export const useMessageActivityStore = create((set, get) => ({
  role: "admin",
  department: "Computer Science",
  range: "Last 30 days",

  setRoleContext: (role = "admin", department = "Computer Science") => {
    const normalizedRole = role === "faculty" ? "faculty" : "admin";
    set({
      role: normalizedRole,
      department: department || "Computer Science",
    });
  },

  setRange: (range) => {
    if (!ACTIVITY_RANGES.includes(range)) return;
    set({ range });
  },

  getCurrentDataset: () => {
    const { role, department, range } = get();
    if (role === "faculty") {
      return buildFacultyDataset(range, department);
    }
    return ADMIN_SERIES[range] || ADMIN_SERIES["Last 30 days"];
  },
}));