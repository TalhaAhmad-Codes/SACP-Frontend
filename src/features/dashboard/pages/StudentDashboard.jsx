// StudentDashboard.jsx
import MainSection from "../../../shared/components/Dashboard/MainSection";
import StatCardData from "../data/StatCardData";

const StudentDashboard = ({ role , cardData}) => {
  const user = { name: "Alex Morgan" };
  const resolvedCards = cardData || StatCardData().student;

  return (
    <div className="min-w-0 h-full overflow-auto flex flex-col gap-4">
      <MainSection cardData={resolvedCards} role={role} user={user} />
      
    </div>
  );
};

export default StudentDashboard;