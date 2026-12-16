import { create } from "zustand";

const UPCOMING_EVENTS = [
  {
    id: 1,
    day: "04",
    month: "DEC",
    title: "Database assignment",
    course: "Database Systems",
    date: "Due in 3 days",
    isDeadline: true,
  },
  {
    id: 2,
    day: "09",
    month: "DEC",
    title: "Midterm examination",
    course: "Database Systems",
    date: "Dec 09 · 9:00 AM",
  },
  {
    id: 3,
    day: "12",
    month: "DEC",
    title: "Project submission",
    course: "Software Engineering",
    date: "Dec 12 · 11:59 PM",
  },
];

const OTHER_UPDATES = [
  {
    id: 1,
    title: "General announcement",
    detail: "Campus office hours updated",
  },
  {
    id: 2,
    title: "Classroom update",
    detail: "Room B-204 · Database Systems",
  },
  {
    id: 3,
    title: "Department notice",
    detail: "Semester information is available",
  },
];

const RECENT_CHATS = [
  {
    id: 1,
    contactName: "Dr. Ahmed",
    preview: "Please check your attendance...",
    updatedAt: "2 min ago",
    isOnline: true,
  },
  {
    id: 2,
    contactName: "Dr. Sara",
    preview: "Your question has been answered.",
    updatedAt: "25 min ago",
    isOnline: true,
  },
];

export const useStudentDashboardSections = create(() => ({
  upcomingEvents: UPCOMING_EVENTS,
  otherUpdates: OTHER_UPDATES,
  recentChats: RECENT_CHATS,
}));
