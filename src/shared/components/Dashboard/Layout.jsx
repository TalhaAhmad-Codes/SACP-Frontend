import { useState, useEffect } from "react";
import Sidebar from "@shared/components/Dashboard/Sidebar";
import DashboardNavbar from "@shared/components/Dashboard/DashboardNavbar";
import { Outlet } from "react-router-dom";

const Layout = () => {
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
    <div className="flex h-screen w-screen bg-slate-100 dark:bg-slate-900 relative overflow-hidden">
      {/* Sidebar Component */}
      <Sidebar open={open} setOpen={setOpen} />

      {/* Main Container */}
      <div
        className={`flex flex-col flex-1 h-full w-full transition-all duration-300 ease-in-out ml-0 ${
          open ? "md:ml-72" : "md:ml-20"
        }`}
      >
        <DashboardNavbar onToggleSidebar={() => setOpen(!open)} />
        
        <main className="flex flex-col flex-1 p-6 overflow-y-auto scrollbar-thin scrollbar-thumb-slate-300 scrollbar-track-slate-100 dark:scrollbar-thumb-slate-700 dark:scrollbar-track-slate-800">
          {/* This renders whatever nested route matches (e.g. /dashboard/analytics, /dashboard/settings) */}
          
          <Outlet/>
        </main>
      </div>
    </div>
  );
};

export default Layout;