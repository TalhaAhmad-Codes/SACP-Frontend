import {GraduationCap,  MessageCircleMore, SquareActivityIcon, TriangleAlert } from "lucide-react"
import MainSection from "../../../shared/components/Dashboard/MainSection";
const FacultyDashboard = ({role, cardData}) => {
  const user={
    name:  "Alex Morgan",
  }
 const FacultyCardData = [
  
  {
    id: 1,
    title: "Students",
    icon: { iconColor: "text-blue-600", iconBg: "bg-blue-100", iconElement: <GraduationCap size={25} strokeWidth={2.5} /> },
   stats: {stat:"284",statLabel: "Students", statLabelColor:""},
  },
  {
    id: 2,
    title: "Messages",
    icon: { iconColor: "text-indigo-700", iconBg: "bg-indigo-100", iconElement: <MessageCircleMore size={20} strokeWidth={2.5} />  },
     stats: {stat:"42",statLabel: "Today", statLabelColor:"text-indigo-700"},
  },
  {
    id: 3,
    title: "Active Rules",
    icon: { iconColor: "text-amber-500", iconBg: "bg-amber-100", iconElement: <SquareActivityIcon size={20} strokeWidth={2.5} />  },
   stats: {stat:"6",statLabel: "Automated", statLabelColor:"text-amber-600"},
  },
  {
    id: 4,
    title: "Pending",
    icon: { iconColor: "text-red-600", iconBg: "bg-red-100", iconElement: <TriangleAlert size={20} strokeWidth={2.5} />  },
     stats: {stat:"3",statLabel: "Action req", statLabelColor:"text-red-600"},

  },
  
];
  return (
    
    <div className="min-w-0 h-full flex flex-col gap-4">
        <MainSection cardData={cardData} role={role} user={user}/>
        </div>
    
  )
}

export default FacultyDashboard;