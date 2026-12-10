// src/shared/components/Dashboard/MainSection.jsx
const MainSection = ({ children }) => {
  return (
    <div className="min-w-0 min-h-screen w-full flex flex-col justify-between gap-7">
      <div className="flex flex-col gap-7 flex-1 w-full">{children}</div>
    </div>
  );
};

export default MainSection;