// HeroSection.jsx
import StatCards from "./StatCards";

const HeroSection = ({ cardData, role }) => {
  return (
    <div className="h-full w-full font-semibold">
      <StatCards cardData={cardData} role={role} />
    </div>
  );
};

export default HeroSection;