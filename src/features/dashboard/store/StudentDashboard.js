// src/features/dashboard/store/StudentDashboard.js
import { create } from "zustand";

const STUDENT_MESSAGES = [
  {
    id: 1,
    sender: "Dr. Ayesha Khan",
    senderName: "Dr. Ayesha Khan",
    course: "CS-301",
    subject: "Attendance warning",
    body: "Your attendance has fallen below the required threshold.",
    createdAt: "11 minutes ago",
    isRead: false,
  },
  {
    id: 2,
    sender: "Department",
    departmentName: "CS Department",
    senderName: "CS Department",
    subject: "Exam schedule",
    body: "Updated examination schedule is now available.",
    createdAt: "2 hours ago",
    isRead: false,
  },
  {
    id: 3,
    sender: "Administration",
    senderName: "Admin Office",
    subject: "Campus services",
    body: "Important notice regarding campus services.",
    createdAt: "Yesterday",
    isRead: false,
  },
  {
    id: 4,
    sender: "Sir Bilal Ahmed",
    senderName: "Sir Bilal Ahmed",
    course: "CS-302",
    subject: "Assignment deadline",
    body: "Assignment 4 deadline extended to Friday, 11:59 PM.",
    createdAt: "",
    isRead: true,
  },
  {
    id: 5,
    sender: "Department",
    departmentName: "Exam Cell",
    senderName: "Exam Cell",
    subject: "Midterm venue changed",
    body: "Midterm venue changed to Hall B. Bring your student card.",
    createdAt: "",
    isRead: false,
  },
  {
    id: 6,
    sender: "Sir Wahaj",
    senderName: "Sir Wahaj",
    course: "MATH-201",
    subject: "Extra class",
    body: "Extra practice class on Saturday at 10 AM.",
    createdAt: "",
    isRead: true,
  },
  {
    id: 7,
    sender: "Administration",
    senderName: "Fee Office",
    subject: "Fee deadline",
    body: "Last date for fee submission is 20th Dec.",
    createdAt: "",
    isRead: false,
  },
  {
    id: 8,
    sender: "Department",
    departmentName: "Library",
    senderName: "Library",
    subject: "Book return",
    body: "Please return issued books before semester end.",
    createdAt: "",
    isRead: true,
  },
  {
    id: 9,
    sender: "Dr. Ayesha Khan",
    senderName: "Dr. Ayesha Khan",
    course: "CS-301",
    subject: "Quiz marks",
    body: "Quiz 3 marks have been uploaded to portal.",
    createdAt: "",
    isRead: true,
  },
];

const Announcements = [
  {
    id: 1,
    subject: "Exam schedule updated",
    source: "Department of Computer Science",
    body: "The final examination timetable for the current semester has been revised. Please check your updated room and slot details on the student portal.",
    createdAt: "10 minutes ago",
    priority: "High priority",
    isNew: true,
  },
  {
    id: 2,
    subject: "Attendance warning",
    source: "Database Systems",
    body: "Your attendance in Database Systems is approaching the minimum threshold. Ensure you attend upcoming lectures to remain eligible for finals.",
    createdAt: "2 hours ago",
    priority: "Important",
    isNew: true,
  },
  {
    id: 3,
    subject: "Assignment deadline reminder",
    source: "Software Engineering",
    body: "Reminder: Sprint 2 deliverables and repository links must be submitted before 11:59 PM tomorrow.",
    createdAt: "Yesterday",
    priority: "Reminder",
    isNew: true,
  },
  {
    id: 4,
    subject: "Lab makeup session announced",
    source: "Operating Systems",
    body: "A makeup lab session for missed practicals is scheduled for Thursday at 2:00 PM in Lab 3.",
    createdAt: "2 days ago",
    priority: "Reminder",
    isNew: false,
  },
  {
    id: 5,
    subject: "Fee challan issuance notice",
    source: "Administration",
    body: "Upcoming semester fee challans have been generated and can be downloaded from the finance tab.",
    createdAt: "3 days ago",
    priority: "Important",
    isNew: false,
  },
];

const PRIORITY_RANK = {
  "High priority": 0,
  Important: 1,
  Reminder: 2,
};

export const compareAnnouncements = (a, b) => {
  // 1. New (isNew: true) comes before already seen (isNew: false)
  if (a.isNew !== b.isNew) {
    return a.isNew ? -1 : 1;
  }

  // 2. Within the same seen group, order by High priority -> Important -> Reminder
  const rankA = PRIORITY_RANK[a.priority] ?? 3;
  const rankB = PRIORITY_RANK[b.priority] ?? 3;
  if (rankA !== rankB) {
    return rankA - rankB;
  }

  // 3. Stable tie-breaker by id
  return (a.id ?? 0) - (b.id ?? 0);
};

export const sortAnnouncementsByPriorityAndNew = (list) =>
  [...list].sort(compareAnnouncements);

export const useMessages = create((set) => ({
  messages: STUDENT_MESSAGES,
  markAsReadActive: false,
  setMarkAsReadActive: (markAsReadActive) => set({ markAsReadActive }),
  markAsRead: (id) =>
    set((s) => ({
      markAsReadActive: true,
      messages: s.messages.map((m) =>
        m.id === id ? { ...m, isRead: true } : m,
      ),
    })),

  markAllAsRead: () =>
    set((s) => ({
      messages: s.messages.map((m) => ({ ...m, isRead: true })),
    })),
}));

export const useAnnouncement = create((set) => ({
  announcements: sortAnnouncementsByPriorityAndNew(Announcements),
  priorityFilter: "All", // "All" | "High priority" | "Important" | "Reminder"

  setPriorityFilter: (priorityFilter) => set({ priorityFilter }),

  // Re-sorts announcements in-place in store state if called explicitly
  PriorityWiseAnnouncements: () =>
    set((s) => ({
      announcements: sortAnnouncementsByPriorityAndNew(s.announcements),
    })),

  markAnnouncementSeen: (id) =>
    set((s) => ({
      announcements: sortAnnouncementsByPriorityAndNew(
        s.announcements.map((a) =>
          a.id === id ? { ...a, isNew: false } : a,
        ),
      ),
    })),

  markAllAnnouncementsSeen: () =>
    set((s) => ({
      announcements: sortAnnouncementsByPriorityAndNew(
        s.announcements.map((a) => ({ ...a, isNew: false })),
      ),
    })),

  dismissAnnouncement: (id) =>
    set((s) => ({
      announcements: s.announcements.filter((a) => a.id !== id),
    })),
}));