// src/shared/components/Dashboard/Layout.jsx
import { useState, useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import Sidebar from "@shared/components/Dashboard/Sidebar";
import DashboardNavbar from "@shared/components/Dashboard/DashboardNavbar";
import Footer from "./DashboardFooter";

const FOOTER_DATA = {
  title: "SACP Portal",
  version: "v1.0.0",
  links: ["Privacy", "Terms", "Support"],
  sla: "99.9% Uptime",
};

const Layout = ({ role, theme, setTheme }) => {
  const location = useLocation();
  const user = {
    name: "Alex Morgan",
    email: "@sacp.edu",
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
    <div className="flex h-screen w-full bg-layout-bg relative overflow-hidden">
      {/* Sidebar stays fixed to viewport height */}
      <Sidebar
        open={open}
        setOpen={setOpen}
        role={role}
        user={user}
        theme={theme}
        setTheme={setTheme}
      />

      {/* Main Column */}
      <div className="flex flex-col flex-1 h-full min-w-0 transition-all duration-300 ease-in-out">
        <DashboardNavbar
          onToggleSidebar={() => setOpen(!open)}
          open={open}
          setOpen={setOpen}
          theme={theme}
          setTheme={setTheme}
          user={user}
        />

        {/* Independent scroll area for route content + Footer */}
        <main className="flex flex-col flex-1 pb-16 sm:pb-0 min-w-0 overflow-y-auto scrollbar-themed">
          <div className="flex-1 flex flex-col pt-6 pb-8 px-3 sm:px-6 min-w-0">
            <AnimatePresence mode="wait">
              <motion.div
                key={location.pathname}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22, ease: "easeOut" }}
                className="flex-1 min-w-0"
              >
                <Outlet />
              </motion.div>
            </AnimatePresence>
          </div>

          <Footer data={FOOTER_DATA} />
        </main>
      </div>
    </div>
  );
};

export default Layout;