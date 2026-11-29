
import {MessageCircle, User,Users} from "lucide-react"
import MainSection from "../../../shared/components/Dashboard/MainSection";
const AdminDashboard = ({role, cardData}) => {
  const user={
    name:  "Alex Morgan",
    
    
  }
 const adminCardData = [
  {
    id: 1,
    title: "Users",
    icon: { iconColor: "text-blue-700", iconBg: "bg-white", iconElement: <Users size={30} strokeWidth={3.5} /> },
     stats: {stat:"4000",statLabel: "", statLabelColor:""},
    breakdown: { faculty: "240", students: "3,180" }
  },
  {
    id: 2,
    title: "Messages",
    subtitle: "(Monthly / Weekly)",
    icon: { iconColor: "text-purple-500", iconBg: "bg-purple-100", iconElement: <MessageCircle size={22} strokeWidth={3.5} /> },
     stats: {stat:"48.7k",statLabel: "", statLabelColor:""}
    
  },
  {
    id: 3,
    title: "Active rules",
    icon: { iconColor: "text-indigo-500", iconBg: "bg-indigo-100", iconElement: <User size={22} strokeWidth={3.5} /> },
     stats: {stat:"94.7%",statLabel: "", statLabelColor:""},
    trend: "+2.4% this week"
  },
  {
    id: 4,
    title: "Delivery sla",
    icon: { iconColor: "text-green-500", iconBg: "bg-green-100", iconElement: <User size={22} strokeWidth={3.5} /> },
    stats: {stat:"98.7%",statLabel: "", statLabelColor:""},
  },
  {
    id: 5,
    title: "System Alerts",
    
    icon: { iconColor: "text-red-500", iconBg: "bg-red-100", iconElement: <User size={22} strokeWidth={3.5} /> },
    stats: {stat:2,statLabel: "Action", statLabelColor:"text-red-600"}
  },  
  
];
  return (
    
    <div className="min-w-0 h-full flex flex-col gap-4">
        <MainSection cardData={cardData} role={role} user={user}/>
        </div>
    
  )
}

export default AdminDashboard