import Header from "./Header";
import HeroSection from "./HeroSection";

const MainSection = ({ cardData, role, user, facultyData = {} }) => {
  return (
    // MotionParent YAHAN MAT LAGAO - Header aur HeroSection khud animate honge
    <div className="min-w-0 min-h-screen w-full flex flex-col justify-between gap-7">
      <div className="flex flex-col gap-7 flex-1 w-full">
        <Header user={user} role={role} />
        <HeroSection cardData={cardData} role={role} facultyData={facultyData} />
      </div>
    </div>
  );
};

export default MainSection;