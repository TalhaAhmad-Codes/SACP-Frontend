// MainSection.jsx
import Header from "./Header";
import HeroSection from "./HeroSection";

const MainSection = ({ cardData, role, user }) => {
  return (
    <div className="min-w-0 h-full w-full flex flex-col gap-7">
      <Header user={user} role={role}/>
      <HeroSection cardData={cardData} role={role} />
    </div>
  );
};

export default MainSection;