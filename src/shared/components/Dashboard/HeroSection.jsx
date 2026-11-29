// import AdminStatCards from "../../../features/dashboard/pages/components/admin/StatCards";
// import FacultyStatCards from "../../../features/dashboard/pages/components/faculty/StatCards";
// import StatCards from "../../../features/dashboard/pages/components/student/StatCards";

import StatCards from "./StatCards"


const HeroSection = ({cardData, role }) => {
  
  return (
    <div className=" h-full w-full font-semibold  ">
      <StatCards cardData={cardData} role={role} />
        {/* <div className="min-w-0 "><StatCards cardData={cardData} role={role}/>lorem55</div> */}
    {/* {role=="admin" && <div className="min-w-0 "><AdminStatCards cardData={cardData} role={role}/></div>}
    {role=="faculty" && <div className="min-w-0 "><FacultyStatCards cardData={cardData} role={role}/></div>}
    {role=="student" && <div className="min-w-0 "><StatCards cardData={cardData} role={role}/></div>} */}
         
    </div>
  )
}

export default HeroSection