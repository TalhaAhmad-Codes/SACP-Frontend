// AdminDashboard.jsx
import MainSection from "../components/MainSection";
import StatCardData from "../data/StatCardData";

const AdminDashboard = ({ role, cardData }) => {
  const user = { name: "Alex Morgan", subText:"Your institution's communication, at a glance." };
  const resolvedCards = cardData || StatCardData().admin;

  return (
    <div className="min-w-0 h-full flex flex-col gap-4">
      <MainSection cardData={resolvedCards} role={role} user={user} />
      
    
    </div>
  );
};

export default AdminDashboard;