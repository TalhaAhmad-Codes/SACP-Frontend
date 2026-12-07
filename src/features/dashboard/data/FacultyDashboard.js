export const facultyData = {
  todayCommunication: [
    { time: "10:30 AM", title: "Attendance warning sent", sub: "34 students", icon: "⚠️" },
    { time: "12:00 PM", title: "Assignment reminder", sub: "87 students", icon: "✅" },
    { time: "03:00 PM", title: "Exam announcement scheduled", sub: "342 students", icon: "📅" },
  ],
  communicationInsights: [
    { title: "14 students", sub: "Have attendance below threshold", icon: "⚠️", color: "bg-yellow-50 text-yellow-700" },
    { title: "9 students", sub: "Haven't acknowledged announcements", icon: "👥", color: "bg-blue-50 text-blue-700" },
    { title: "3 priority messages", sub: "Are waiting for your response", icon: "✉️", color: "bg-red-50 text-red-700" },
  ],
  studentMessages: [
    { name: "Ahmed", msg: "Attendance issue", tag: "High priority", tagColor: "text-red-500" },
    { name: "Sara", msg: "Assignment question", tag: "In progress", tagColor: "text-yellow-500" },
    { name: "Ali", msg: "General inquiry", tag: "Resolved", tagColor: "text-green-500" },
  ],
  myCampaigns: [
    { title: "Attendance warning", sub: "34 students notified", status: "Completed", color: "bg-green-100 text-green-700" },
    { title: "Midterm announcement", sub: "Dec 12 | 10:00 AM", status: "Scheduled", color: "bg-blue-100 text-blue-700" },
    { title: "Assignment reminder", sub: "Sent 2h ago", status: "Draft", color: "bg-gray-100 text-gray-600" },
    { title: "Exam reminder", sub: "Dec 15 | 10:00 AM", status: "Scheduled", color: "bg-blue-100 text-blue-700" },
  ],
  automationRules: [
    { title: "Attendance < 75%", sub: "Attendance warning", status: "Active" },
    { title: "Assignment due < 2 days", sub: "Deadline reminder", status: "Active" },
    { title: "Exam reminder", sub: "Upcoming examinations", status: "Active" },
    { title: "Low engagement", sub: "Student follow-up", status: "Disabled" },
  ],
};