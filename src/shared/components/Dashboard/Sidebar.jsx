import { useState } from "react";
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import sacpNewLogo from "../../../assets/sacp-new-logo.svg";

import {
  ChevronLeft,
  LayoutDashboard,
  BookOpenText,
  Send,
  Workflow,
  Settings,
  LogOut,
  Search,
} from "lucide-react";

const FloatingLabel = ({ title }) => (
  <div className="absolute left-full top-1/2 -translate-y-1/2 ml-4 px-3 py-1.5 rounded-lg bg-tooltip-bg border border-tooltip-border text-inverse text-tooltip font-medium whitespace-nowrap shadow-sidebar-tooltip opacity-0 translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 pointer-events-none z-50">
    {title}
  </div>
);

const SectionHeader = ({ label, open }) =>
  open ? (
    <motion.div
      initial={{ opacity: 0, x: -6 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.25, delay: 0.05 }}
      className="h-4 px-3 mb-1 flex items-center text-sidebar-caption font-semibold uppercase tracking-wider text-sidebar-section"
    >
      {label}
    </motion.div>
  ) : (
    <div className="my-2 mx-3 border-t border-sidebar-border" />
  );

const Sidebar = ({ open, setOpen, role, user }) => {
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();
  const { pathname } = useLocation();

  const userRole = typeof role === "object" ? role?.role : role || "student";
  const normalizedPathname = pathname.replace(/\/+$/, "") || "/";
  const dashboardBasePath = `/${userRole}`;
  const isOnDashboard =
    normalizedPathname === dashboardBasePath ||
    normalizedPathname === `${dashboardBasePath}/dashboard`;

  const closeDrawerOnMobile = () => {
    if (window.innerWidth < 1024) {
      setOpen?.(false);
    }
  };

  function handleLogoClick() {
    closeDrawerOnMobile();

    if (isOnDashboard) {
      alert("You are already on the dashboard page.");
    } else {
      navigate(dashboardBasePath);
    }
  }

  const handleSearchKeyDown = (e) => {
    if (e.key === "Enter" && searchQuery.trim()) {
      navigate(
        `/${userRole}/search?q=${encodeURIComponent(searchQuery.trim())}`
      );
      closeDrawerOnMobile();
    }
  };

  const currentUser = {
    name: user?.name || "Alex Morgan",
    email: user?.email || `${userRole}@sacp.edu`,
    avatar:
      user?.avatar ||
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80",
  };

  const mainMenu = [
    {
      id: "dashboard",
      title: "Dashboard",
      mobileTitle: "Home",
      icon: <LayoutDashboard size={22} strokeWidth={2.2} />,
      path: dashboardBasePath,
      end: true,
      role: ["admin", "faculty", "student"],
    },
    {
      id: "academic",
      title: "Academic",
      mobileTitle: "Academic",
      icon: <BookOpenText size={22} strokeWidth={2.2} />,
      path: `/${userRole}/academic`,
      role: ["admin", "faculty", "student"],
    },
    {
      id: "communication",
      title: "Communication",
      mobileTitle: "Messages",
      icon: <Send size={22} strokeWidth={2.2} />,
      path: `/${userRole}/communication`,
      role: ["admin", "faculty", "student"],
      badge: "3",
    },
  ];

  const workspaceMenu = [
    {
      id: "automation",
      title: "Automation",
      mobileTitle: "Automate",
      icon: <Workflow size={22} strokeWidth={2.2} />,
      path: `/${userRole}/automation`,
      role: ["admin", "faculty"],
    },
  ];

  const bottomMenu = [
    {
      id: "settings",
      title: "Settings",
      icon: <Settings size={22} strokeWidth={2.2} />,
      path: `/${userRole}/settings`,
      role: ["admin", "faculty", "student"],
    },
  ];

  const filterItems = (items) =>
    items.filter(
      (item) =>
        item.role.includes(userRole) &&
        item.title.toLowerCase().includes(searchQuery.toLowerCase())
    );

  const filteredMain = filterItems(mainMenu);
  const filteredWorkspace = filterItems(workspaceMenu);
  const filteredBottom = filterItems(bottomMenu);

  const mobilePrimaryTabs = [
    ...mainMenu.filter((item) => item.role.includes(userRole)),
    ...workspaceMenu.filter((item) => item.role.includes(userRole)),
  ];

  const resolveItemActive = (item, navIsActive) =>
    item.id === "dashboard" ? navIsActive || isOnDashboard : navIsActive;

  const renderDesktopItem = (item) => (
    <li key={item.id} className="w-full list-none">
      <NavLink
        to={item.path}
        end={item.end}
        onClick={closeDrawerOnMobile}
        className={({ isActive }) => {
          const active = resolveItemActive(item, isActive);
          const base = `group relative flex items-center h-10 w-full px-3 rounded-lg text-sidebar-item transition-all duration-200 ${
            open ? "justify-between" : "justify-center"
          }`;

          return active
            ? `${base} bg-sidebar-active-soft text-sidebar-text-active font-semibold shadow-sidebar-active ring-1 ring-sidebar-active-ring`
            : `${base} text-sidebar-text font-medium hover:bg-sidebar-hover hover:text-sidebar-text-active hover:shadow-sidebar-item-hover hover:translate-x-0.5`;
        }}
      >
        {({ isActive }) => {
          const active = resolveItemActive(item, isActive);

          return (
            <>
              {active && (
                <motion.span
                  layoutId="sidebarActivePill"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  className="absolute left-0 top-1.5 bottom-1.5 w-1 rounded-r-full bg-sidebar-active"
                />
              )}

              <div className={`flex items-center ${open ? "gap-3 min-w-0" : ""}`}>
                <motion.span
                  whileHover={{ scale: 1.12 }}
                  whileTap={{ scale: 0.92 }}
                  transition={{ type: "spring", stiffness: 450, damping: 22 }}
                  className={`shrink-0 flex items-center justify-center transition-colors duration-200 ${
                    active
                      ? "text-sidebar-active"
                      : "text-sidebar-text-muted group-hover:text-sidebar-active"
                  }`}
                >
                  {item.icon}
                </motion.span>
                {open && <span className="truncate">{item.title}</span>}
              </div>

              {open && item.badge && (
                <span
                  className={`ml-2 px-1.5 py-0.5 text-sidebar-caption font-semibold rounded-md border animate-badge-breathe transition-colors ${
                    active
                      ? "bg-sidebar-active text-inverse border-sidebar-active"
                      : "bg-sidebar-bg text-sidebar-text-active border-sidebar-border group-hover:border-sidebar-border-hover"
                  }`}
                >
                  {item.badge}
                </span>
              )}

              {!open && item.badge && (
                <span className="absolute top-1.5 right-2 w-2 h-2 rounded-full bg-notify-badge animate-badge-breathe" />
              )}

              {!open && <FloatingLabel title={item.title} />}
            </>
          );
        }}
      </NavLink>
    </li>
  );

  return (
    <>
      {/* Backdrop for tablet (sm to lg) when drawer is open */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setOpen?.(false)}
            className="hidden sm:block lg:hidden fixed inset-0 bg-overlay/35 backdrop-blur-xs z-30"
          />
        )}
      </AnimatePresence>

      {/* =====================================================================
          1. TABLET & DESKTOP SIDEBAR (Visible from sm up; drawer below lg)
         ===================================================================== */}
      <aside
        className={`hidden sm:flex fixed lg:static inset-y-0 left-0 z-40 lg:z-30 h-screen bg-sidebar-bg border-r border-sidebar-border shadow-sidebar py-6 px-4 transition-all duration-300 ease-in-out flex-col justify-between shrink-0 select-none overflow-hidden lg:overflow-visible ${
          open ? "w-60 translate-x-0" : "w-20 -translate-x-full lg:translate-x-0"
        }`}
      >
        {/* Edge Toggle Button */}
        <motion.button
          type="button"
          whileHover={{ scale: 1.12 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => setOpen(!open)}
          aria-label="Toggle Sidebar"
          className="hidden lg:flex absolute top-7 -right-3 z-50 w-6 h-6 rounded-full bg-sidebar-bg border border-sidebar-border shadow-sidebar-toggle hover:shadow-sidebar-toggle-hover hover:border-sidebar-toggle-hover-border items-center justify-center cursor-pointer text-sidebar-text-muted hover:text-sidebar-active transition-colors duration-200"
        >
          <ChevronLeft
            size={15}
            strokeWidth={2.2}
            className={`transition-transform duration-300 ${
              open ? "rotate-0" : "rotate-180"
            }`}
          />
        </motion.button>

        {/* Top Section: Brand + Search + Navigation */}
        <div className="flex flex-col min-h-0">
          <div
            className={`flex items-center h-10 mb-4 ${
              open ? "gap-2.5 px-1" : "justify-center"
            }`}
          >
            <motion.button
              type="button"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.96 }}
              onClick={handleLogoClick}
              className="flex items-center gap-2 text-left cursor-pointer focus:outline-none"
            >
              <motion.img
                whileHover={{ rotate: [0, -6, 6, 0] }}
                transition={{ duration: 0.45 }}
                src={sacpNewLogo}
                alt="SACP"
                className="w-11 h-11 shrink-0"
              />
              {open && (
                <motion.div
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.25 }}
                  className="flex flex-col"
                >
                  <h1 className="brand text-brand-wordmark text-brand-text-SAC">
                    S<span className="lam">Λ</span>C
                    <span className="text-brand-text-P">P</span>
                  </h1>
                  <p className="text-xxs text-center text-brand-abbreviation">
                    Smart Academic Communication Platform
                  </p>
                </motion.div>
              )}
            </motion.button>
          </div>

          <div className="flex flex-col gap-5">
            {/* Search Bar */}
            <div className="flex shrink-0">
              {open ? (
                <motion.div
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2 }}
                  className="relative flex items-center h-8 w-full"
                >
                  <Search
                    size={14}
                    strokeWidth={2}
                    className="absolute left-3 text-sidebar-text-muted pointer-events-none"
                  />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    onKeyDown={handleSearchKeyDown}
                    placeholder="Search for anything..."
                    className="w-full h-8 pl-8 pr-3 rounded-lg bg-sidebar-search-bg border border-sidebar-border focus:border-sidebar-search-border-focus focus:bg-sidebar-search-focus focus:ring-2 focus:ring-sidebar-search-ring text-sidebar-body text-sidebar-text placeholder:text-sidebar-text-muted outline-none transition-all duration-200"
                  />
                </motion.div>
              ) : (
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.06 }}
                  whileTap={{ scale: 0.94 }}
                  onClick={() => setOpen(true)}
                  aria-label="Search"
                  className="group relative flex items-center justify-center w-full h-10 rounded-lg text-sidebar-text-muted hover:bg-sidebar-hover hover:text-sidebar-active hover:shadow-sidebar-item-hover transition-colors duration-200"
                >
                  <Search size={20} strokeWidth={2.5} />
                  <FloatingLabel title="Search" />
                </motion.button>
              )}
            </div>

            {/* Main Navigation */}
            <div className="flex flex-col gap-1">
              <SectionHeader label="Main" open={open} />
              <ul className="flex flex-col gap-3">
                {filteredMain.map((item) => renderDesktopItem(item))}
              </ul>
            </div>

            {/* Workspace Navigation */}
            {filteredWorkspace.length > 0 && (
              <div className="flex flex-col gap-1">
                <SectionHeader label="Workspace" open={open} />
                <ul className="flex flex-col gap-1">
                  {filteredWorkspace.map((item) => renderDesktopItem(item))}
                </ul>
              </div>
            )}
          </div>
        </div>

        {/* Bottom Section: Settings + Profile + Logout */}
        <div className="flex flex-col shrink-0 gap-2">
          <ul className="flex flex-col gap-1">
            {filteredBottom.map((item) => renderDesktopItem(item))}
          </ul>

          <div className="border-t border-sidebar-border" />

          <div
            className={`flex items-center h-11 rounded-xl transition-colors ${
              open
                ? "justify-between px-1.5 hover:bg-sidebar-surface"
                : "justify-center"
            }`}
          >
            <NavLink
              to={`/${userRole}/profile`}
              onClick={closeDrawerOnMobile}
              className="group relative flex items-center gap-3 min-w-0 flex-1 py-1 rounded-lg"
            >
              {({ isActive }) => (
                <>
                  <motion.img
                    whileHover={{ scale: 1.08 }}
                    whileTap={{ scale: 0.95 }}
                    transition={{ type: "spring", stiffness: 400, damping: 22 }}
                    src={currentUser.avatar}
                    alt={currentUser.name}
                    className={`w-9 h-9 rounded-full object-cover border border-sidebar-border ring-2 shrink-0 ${
                      isActive
                        ? "ring-sidebar-active"
                        : "ring-sidebar-avatar-ring"
                    }`}
                  />
                  {open ? (
                    <div className="flex flex-col min-w-0 leading-tight">
                      <span className="text-sidebar-body font-semibold text-sidebar-text truncate">
                        {currentUser.name}
                      </span>
                      <span className="text-sidebar-caption text-sidebar-text-muted truncate">
                        {currentUser.email}
                      </span>
                    </div>
                  ) : (
                    <FloatingLabel title="Profile" />
                  )}
                </>
              )}
            </NavLink>

            {open && (
              <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
                <NavLink
                  to="/login"
                  title="Log Out"
                  className="p-2 rounded-lg text-sidebar-danger hover:bg-sidebar-danger-bg transition-colors shrink-0 block"
                >
                  <LogOut size={18} strokeWidth={1.85} />
                </NavLink>
              </motion.div>
            )}
          </div>

          {!open && (
            <NavLink
              to="/login"
              aria-label="Log Out"
              className="group relative mt-2 flex items-center justify-center h-10 w-full rounded-lg text-sidebar-text-muted hover:bg-sidebar-danger-bg hover:text-sidebar-danger-hover transition-colors"
            >
              <motion.span whileHover={{ x: 2 }} className="inline-flex">
                <LogOut size={20} strokeWidth={1.85} />
              </motion.span>
              <FloatingLabel title="Log Out" />
            </NavLink>
          )}
        </div>
      </aside>

      {/* =====================================================================
          2. MOBILE YOUTUBE-STYLE BOTTOM BAR (< sm)
         ===================================================================== */}
      <nav
        aria-label="Mobile Navigation"
        className="sm:hidden fixed bottom-0 inset-x-0 z-40 h-16 bg-sidebar-bg/95 backdrop-blur-md border-t border-sidebar-border px-2 pb-safe flex items-center justify-around select-none"
      >
        {mobilePrimaryTabs.map((item) => (
          <NavLink
            key={item.id}
            to={item.path}
            end={item.end}
            className={({ isActive }) => {
              const active = resolveItemActive(item, isActive);
              return `relative flex flex-col items-center justify-center flex-1 h-full gap-1 transition-colors ${
                active
                  ? "text-sidebar-active font-semibold"
                  : "text-sidebar-text-muted hover:text-sidebar-text-active"
              }`;
            }}
          >
            {({ isActive }) => {
              const active = resolveItemActive(item, isActive);
              return (
                <motion.div
                  whileTap={{ scale: 0.88 }}
                  className="flex flex-col items-center justify-center gap-1"
                >
                  <div className="relative flex items-center justify-center">
                    <span
                      className={`px-3 py-1 rounded-full transition-colors duration-200 ${
                        active ? "bg-sidebar-active-soft" : ""
                      }`}
                    >
                      {item.icon}
                    </span>

                    {item.badge && (
                      <span className="absolute -top-0.5 right-1.5 min-w-4 h-4 px-1 flex items-center justify-center rounded-full bg-notify-badge text-inverse text-tab-label font-bold leading-none animate-badge-breathe">
                        {item.badge}
                      </span>
                    )}
                  </div>

                  <span className="text-tab-label tracking-tight truncate max-w-16">
                    {item.mobileTitle || item.title}
                  </span>
                </motion.div>
              );
            }}
          </NavLink>
        ))}

        <NavLink
          to={`/${userRole}/profile`}
          className={({ isActive }) =>
            `flex flex-col items-center justify-center flex-1 h-full gap-1 transition-colors ${
              isActive
                ? "text-sidebar-active font-semibold"
                : "text-sidebar-text-muted hover:text-sidebar-text-active"
            }`
          }
        >
          {({ isActive }) => (
            <motion.div
              whileTap={{ scale: 0.88 }}
              className="flex flex-col items-center justify-center gap-1"
            >
              <div className="py-1">
                <img
                  src={currentUser.avatar}
                  alt={currentUser.name}
                  className={`w-6 h-6 rounded-full object-cover transition-all duration-200 ${
                    isActive
                      ? "ring-2 ring-sidebar-active scale-105"
                      : "border border-sidebar-border"
                  }`}
                />
              </div>
              <span className="text-tab-label tracking-tight">You</span>
            </motion.div>
          )}
        </NavLink>
      </nav>
    </>
  );
};

export default Sidebar;