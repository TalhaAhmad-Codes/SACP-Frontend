// src/features/dashboard/pages/FacultyDashboard.jsx
import MainSection from "@shared/components/Dashboard/MainSection";
import StatCardData from "../data/StatCardData";
import { facultyData } from "../data/FacultyDashboard";
import Header from "../components/Header";
import HeroSection from "../components/HeroSection";

const FacultyDashboard = ({ role, cardData }) => {
  const user = { name: "Alex Morgan", subText: "A clear view of your students and communication." };
  const resolvedCards = cardData || StatCardData().faculty;
  return (
    <div className="min-w-0 h-full flex flex-col gap-4">
      <MainSection>
        <Header user={user} role={role} />
        <HeroSection cardData={resolvedCards} role={role} facultyData={facultyData} />
      </MainSection>
    </div>
  );
};
export default FacultyDashboard;