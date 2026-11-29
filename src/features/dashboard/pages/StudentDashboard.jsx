import MainSection from "../../../shared/components/Dashboard/MainSection";
import {User} from "lucide-react"
const StudentDashboard = ({role, cardData}) => {
  const user={
    name:  "Alex Morgan",
  }
 const StudentCardData = [
  {
    id: 1,
    title: "Messages",
    icon: { iconColor: "text-blue-500", iconBg: "bg-blue-100", iconElement: <User size={20} strokeWidth={2.5} /> },
   stats: {stat:"98.7%",statLabel: "", statLabelColor:""},
    breakdown: { faculty: "240", students: "3,180" }
  },
  {
    id: 2,
    title: "Important Messages",
    subtitle: "(Monthly / Weekly)",
    icon: { iconColor: "text-purple-500", iconBg: "bg-purple-100", iconElement: null },
     stats: {stat:"98.7%",statLabel: "", statLabelColor:""},
    weeklyStat: "12,400"
  },
  {
    id: 3,
    title: "Unread Messages",
    subtitle: "Categorized by departments",
    icon: { iconColor: "text-emerald-500", iconBg: "bg-emerald-100", iconElement: null },
   stats: {stat:"98.7%",statLabel: "", statLabelColor:""},
    trend: "+2.4% this week"
  },
  {
    id: 4,
    title: "Upcoming Events",
    subtitle: "System-wide benchmark",
    icon: { iconColor: "text-amber-500", iconBg: "bg-amber-100", iconElement: null },
     stats: {stat:"98.7%",statLabel: "", statLabelColor:""},
  },
  
];
  return (
    
    <div className="min-w-0 h-full flex flex-col gap-4">
        <MainSection cardData={cardData} role={role} user={user}/>
        </div>
    
  )
}

export default StudentDashboard;