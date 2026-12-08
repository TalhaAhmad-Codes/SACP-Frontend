// FacultyDashboard.jsx
import MainSection from "../components/MainSection";
import StatCardData from "../data/StatCardData";
import { facultyData } from "../data/FacultyDashboard";

const FacultyDashboard = ({ role, cardData }) => {
  const user = { name: "Alex Morgan", subText:"A clear view of your students and communication."};
  const resolvedCards = cardData || StatCardData().faculty;

  return (
    <div className="min-w-0 h-full flex flex-col gap-4 overflow-auto">
      <MainSection
        cardData={resolvedCards}
        role={role}
        user={user}
        facultyData={facultyData}
      />
      
    </div>
  );
};

export default FacultyDashboard;