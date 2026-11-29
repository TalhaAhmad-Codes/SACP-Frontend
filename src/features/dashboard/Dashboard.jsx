import AdminDashboard from "./pages/AdminDashboard";
import FacultyDashboard from "./pages/FacultyDashboard";
import StudentDashboard from "./pages/StudentDashboard";
import StatCardData from "./Data/StatCardData.jsx";
const Dashboard = ({role}) => {
  // const user = {name:"Furqan",
  //   text:"Hello this is the Dashboard of Furqan"
  // }
  return (
    <div className="h-full w-full p-3 ">
      {role === "admin" && <AdminDashboard role={role} cardData={StatCardData.admin}/>}
      {role === "faculty" && <FacultyDashboard role={role} cardData={StatCardData.faculty}/>}
      {role === "student" && <StudentDashboard role={role} cardData={StatCardData.student}/>}
    </div>
  )
}

export default Dashboard