// src/features/dashboard/pages/StudentDashboard.jsx
import MainSection from "@shared/components/Dashboard/MainSection";
import StatCardData from "../data/StatCardData";
import Header from "../components/Header";
import HeroSection from "../components/HeroSection";

const StudentDashboard = ({ role, cardData }) => {
  const user = { name: "Alex Morgan", subText: "Your messages, reminders and conversations in one place." };
  const resolvedCards = cardData || StatCardData().student;
  return (
    <div className="min-w-0 h-full flex flex-col gap-4">
      <MainSection>
        <Header user={user} role={role} />
        <HeroSection cardData={resolvedCards} role={role} />
        
      </MainSection>
    </div>
  );
};
export default StudentDashboard;