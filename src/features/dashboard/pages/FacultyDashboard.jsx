// FacultyDashboard.jsx
import MainSection from "../../../shared/components/Dashboard/MainSection";
import StatCardData from "../data/StatCardData";

const FacultyDashboard = ({ role, cardData }) => {
  const user = { name: "Alex Morgan" };
  const resolvedCards = cardData || StatCardData().faculty;

  return (
    <div className="min-w-0 h-full flex flex-col gap-4 overflow-auto">
      <MainSection cardData={resolvedCards} role={role} user={user} />
      
    </div>
  );
};

export default FacultyDashboard;