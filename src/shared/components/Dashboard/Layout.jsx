// src/shared/components/Dashboard/Layout.jsx
import { useState, useEffect } from "react";
import Sidebar from "@shared/components/Dashboard/Sidebar";
import DashboardNavbar from "@shared/components/Dashboard/DashboardNavbar";
import { Outlet } from "react-router-dom";

const Layout = ({ role, theme, setTheme }) => {
  const user = {
    name:  "Alex Morgan",
    email:  `@sacp.edu`,
    avatar:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80",
  };
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 768) {
        setOpen(false);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div className="flex h-screen w-full bg-layout-bg  relative overflow-hidden">
      {/* Sidebar Component */}
      <Sidebar open={open} setOpen={setOpen} role={role} user={user} theme={theme} setTheme={setTheme}/>

      {/* Main Container - Dynamically adjusts margin based on sidebar state on desktop */}
      <div
        className={`flex flex-col flex-1 h-full w-full transition-all duration-300 ease-in-out`}
      >
        <DashboardNavbar onToggleSidebar={() =>  setOpen(!open)} open={open} setOpen={setOpen} theme={theme}  setTheme={setTheme} user={user} />
        
        {/* scrollbar colors come from --color-scrollbar-thumb / -track in index.css */}
        <main className="flex flex-col flex-1 py-6 px-3 sm:p-6 min-w-0 overflow-y-auto scrollbar-themed">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default Layout;
