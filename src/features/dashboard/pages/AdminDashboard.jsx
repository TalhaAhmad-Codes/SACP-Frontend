// src/features/dashboard/pages/AdminDashboard.jsx
import MainSection from "@shared/components/Dashboard/MainSection";
import StatCardData from "../data/StatCardData";
import Header from "../components/Header";
import HeroSection from "../components/HeroSection";

const AdminDashboard = ({ role, cardData }) => {
  const user = { name: "Alex Morgan", subText: "Your institution's communication, at a glance." };
  const resolvedCards = cardData || StatCardData().admin;
  return (
    <div className="min-w-0 h-full flex flex-col gap-4">
      <MainSection>
        <Header user={user} role={role} />
        <HeroSection cardData={resolvedCards} role={role} />
      </MainSection>
    </div>
  );
};
export default AdminDashboard;