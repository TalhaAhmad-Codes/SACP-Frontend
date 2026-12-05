import { create } from "zustand";

export const DEGREES = [
  "BS Computer Science",
  "BS Software Engineering",
  "BS Economics",
  "BBA Business Analytics",
  "BS Mathematics",
];

export const DEPARTMENTS = [
  "Computer Science",
  "Software Engineering",
  "Economics",
  "Business",
  "Mathematics",
];

export const SEMESTERS = [
  "1st Semester",
  "2nd Semester",
  "3rd Semester",
  "4th Semester",
  "5th Semester",
  "6th Semester",
  "7th Semester",
  "8th Semester",
];

export const SECTIONS = ["Section A", "Section B", "Section C"];

export const AUDIENCES = [
  "Students & faculty",
  "Students only",
  "Faculty only",
];

export const DATE_RANGES = [
  "Nov 02 – Dec 01, 2026",
  "This week",
  "Last 7 days",
  "This month",
  "Current semester",
];

export const initialEngagementRecords = [
  // Computer Science
  { id: "1", code: "CS-101", course: "Programming Fundamentals", department: "Computer Science", degree: "BS Computer Science", semester: "1st Semester", section: "Section A", audience: "Students & faculty", dateRange: "This week", totalSent: 420, seen: 360 },
  { id: "2", code: "CS-102", course: "Intro to ICT", department: "Computer Science", degree: "BS Computer Science", semester: "1st Semester", section: "Section B", audience: "Students only", dateRange: "Last 7 days", totalSent: 350, seen: 294 },
  { id: "3", code: "CS-104", course: "Discrete Structures", department: "Computer Science", degree: "BS Computer Science", semester: "2nd Semester", section: "Section A", audience: "Students & faculty", dateRange: "This month", totalSent: 380, seen: 312 },
  { id: "4", code: "CS-106", course: "Digital Logic Design", department: "Computer Science", degree: "BS Computer Science", semester: "2nd Semester", section: "Section B", audience: "Students only", dateRange: "Current semester", totalSent: 310, seen: 254 },
  { id: "5", code: "CS-201", course: "Data Structures", department: "Computer Science", degree: "BS Computer Science", semester: "3rd Semester", section: "Section A", audience: "Students & faculty", dateRange: "Nov 02 – Dec 01, 2026", totalSent: 490, seen: 416 },
  { id: "6", code: "CS-301", course: "Database Systems", department: "Computer Science", degree: "BS Computer Science", semester: "4th Semester", section: "Section A", audience: "Students & faculty", dateRange: "This week", totalSent: 540, seen: 468 },
  { id: "7", code: "CS-305", course: "Operating Systems", department: "Computer Science", degree: "BS Computer Science", semester: "5th Semester", section: "Section C", audience: "Faculty only", dateRange: "This month", totalSent: 280, seen: 238 },
  { id: "8", code: "CS-410", course: "Information Security", department: "Computer Science", degree: "BS Computer Science", semester: "7th Semester", section: "Section B", audience: "Students & faculty", dateRange: "Current semester", totalSent: 360, seen: 306 },

  // Economics (for cross-department faculty semester comparison)
  { id: "9", code: "EC-101", course: "Microeconomics Principles", department: "Economics", degree: "BS Economics", semester: "1st Semester", section: "Section A", audience: "Students & faculty", dateRange: "This week", totalSent: 390, seen: 324 },
  { id: "10", code: "EC-103", course: "Economic Statistics", department: "Economics", degree: "BS Economics", semester: "1st Semester", section: "Section B", audience: "Students only", dateRange: "Last 7 days", totalSent: 270, seen: 216 },
  { id: "11", code: "EC-105", course: "Macroeconomics Foundations", department: "Economics", degree: "BS Economics", semester: "2nd Semester", section: "Section A", audience: "Students & faculty", dateRange: "This month", totalSent: 410, seen: 344 },
  { id: "12", code: "EC-202", course: "Econometrics I", department: "Economics", degree: "BS Economics", semester: "3rd Semester", section: "Section C", audience: "Students & faculty", dateRange: "Current semester", totalSent: 330, seen: 277 },

  // Software Engineering
  { id: "13", code: "SE-101", course: "Software Construction", department: "Software Engineering", degree: "BS Software Engineering", semester: "1st Semester", section: "Section A", audience: "Students & faculty", dateRange: "This week", totalSent: 450, seen: 382 },
  { id: "14", code: "SE-204", course: "Design Patterns", department: "Software Engineering", degree: "BS Software Engineering", semester: "4th Semester", section: "Section B", audience: "Students only", dateRange: "This month", totalSent: 370, seen: 310 },

  // Business
  { id: "15", code: "BA-101", course: "Principles of Management", department: "Business", degree: "BBA Business Analytics", semester: "1st Semester", section: "Section A", audience: "Students & faculty", dateRange: "Nov 02 – Dec 01, 2026", totalSent: 520, seen: 426 },
  { id: "16", code: "BA-203", course: "Financial Accounting", department: "Business", degree: "BBA Business Analytics", semester: "2nd Semester", section: "Section B", audience: "Students & faculty", dateRange: "This week", totalSent: 440, seen: 365 },

  // Mathematics
  { id: "17", code: "MT-101", course: "Calculus & Linear Algebra", department: "Mathematics", degree: "BS Mathematics", semester: "1st Semester", section: "Section A", audience: "Students & faculty", dateRange: "This week", totalSent: 410, seen: 336 },
  { id: "18", code: "MT-202", course: "Differential Equations", department: "Mathematics", degree: "BS Mathematics", semester: "2nd Semester", section: "Section A", audience: "Students only", dateRange: "This month", totalSent: 350, seen: 287 },
];

export const getDefaultFilters = (role = "admin", facultyDepartment = "Computer Science") => ({
  degree: role === "admin" ? DEGREES[0] : "All degrees",
  department: role === "faculty" ? facultyDepartment : "ALL_DEPARTMENTS",
  semester: "ALL_SEMESTERS",
  course: "ALL_COURSES",
  section: "ALL_SECTIONS",
  audience: "Students & faculty",
  dateRange: DATE_RANGES[0],
});

const normalizeCompareByForRole = (role, compareBy) => {
  if (role === "faculty" && compareBy === "Department") {
    return "Course";
  }
  return compareBy;
};

const enforceFilterConstraints = (role, compareBy, nextFilters, records, facultyDepartment) => {
  const updated = { ...nextFilters };

  if (role === "faculty") {
    updated.department = facultyDepartment;
    if (compareBy === "Semester") {
      updated.course = "ALL_COURSES";
    }
    return updated;
  }

  // Admin rules
  if (compareBy === "Department") {
    updated.course = "ALL_COURSES";
  } else if (compareBy === "Semester") {
    updated.course = "ALL_COURSES";
    if (!updated.degree || updated.degree === "ALL_DEGREES") {
      updated.degree = DEGREES[0];
    }
    if (!updated.department || updated.department === "ALL_DEPARTMENTS") {
      const firstDept =
        records.find((r) => r.degree === updated.degree)?.department || DEPARTMENTS[0];
      updated.department = firstDept;
    }
  } else if (compareBy === "Course") {
    if (!updated.degree || updated.degree === "ALL_DEGREES") {
      updated.degree = DEGREES[0];
    }
    if (!updated.department || updated.department === "ALL_DEPARTMENTS") {
      updated.department =
        records.find((r) => r.degree === updated.degree)?.department || DEPARTMENTS[0];
    }
    if (!updated.semester || updated.semester === "ALL_SEMESTERS") {
      updated.semester = SEMESTERS[0];
    }
  }

  return updated;
};

export const useEngagementStore = create((set) => ({
  activeRole: "admin",
  facultyDepartment: "Computer Science",
  timeline: "Month",
  compareBy: "Department",
  filters: getDefaultFilters("admin", "Computer Science"),
  records: initialEngagementRecords,

  initForRole: (role, facultyDepartment = "Computer Science") =>
    set(() => {
      const normalizedRole = role === "faculty" ? "faculty" : "admin";
      const defaultCompare = normalizedRole === "faculty" ? "Course" : "Department";
      return {
        activeRole: normalizedRole,
        facultyDepartment,
        compareBy: defaultCompare,
        filters: getDefaultFilters(normalizedRole, facultyDepartment),
      };
    }),

  setTimeline: (timeline) => set({ timeline }),

  setCompareBy: (nextMode) =>
    set((state) => {
      const mode = normalizeCompareByForRole(state.activeRole, nextMode);
      const constrainedFilters = enforceFilterConstraints(
        state.activeRole,
        mode,
        state.filters,
        state.records,
        state.facultyDepartment
      );
      return {
        compareBy: mode,
        filters: constrainedFilters,
      };
    }),

  setFilter: (key, value) =>
    set((state) => {
      let nextFilters = { ...state.filters, [key]: value };

      // Keep department aligned when degree changes in single-selection modes
      if (state.activeRole === "admin" && key === "degree" && state.compareBy !== "Department") {
        const matchingDept = state.records.find((r) => r.degree === value)?.department;
        if (matchingDept) {
          nextFilters.department = matchingDept;
        }
        nextFilters.course = "ALL_COURSES";
      }

      if (key === "department" || key === "semester") {
        nextFilters.course = "ALL_COURSES";
      }

      nextFilters = enforceFilterConstraints(
        state.activeRole,
        state.compareBy,
        nextFilters,
        state.records,
        state.facultyDepartment
      );

      return { filters: nextFilters };
    }),

  resetFilters: () =>
    set((state) => {
      const defaultCompare = state.activeRole === "faculty" ? "Course" : "Department";
      return {
        timeline: state.activeRole === "faculty" ? "Week" : "Month",
        compareBy: defaultCompare,
        filters: getDefaultFilters(state.activeRole, state.facultyDepartment),
      };
    }),
}));