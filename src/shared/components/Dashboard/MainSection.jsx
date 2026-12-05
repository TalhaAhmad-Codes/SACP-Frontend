// MainSection.jsx
import Header from "./Header";
import HeroSection from "./HeroSection";

const MainSection = ({ cardData, role, user }) => {
  return (
    <div className="min-w-0 h-full w-full flex flex-col gap-4">
      <Header user={user} />
      <HeroSection cardData={cardData} role={role} />
    </div>
  );
};

export default MainSection;