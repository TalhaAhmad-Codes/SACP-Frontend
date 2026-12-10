// src/shared/components/Dashboard/DashboardNavbar.jsx
import {
  ArrowLeft,
  ArrowUpRight,
  Bell,
  MessageCircle,
  Sun,
  Moon,
  Menu,
  Search,
  X,
} from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import sacpNewLogo from "../../../assets/sacp-new-logo.svg";
import SearchInput from "./SearchInput";

const SEARCH_DESTINATIONS = [
  { label: "Dashboard Overview", pathSuffix: "dashboard" },
  { label: "Announcements & Notices", pathSuffix: "communication" },
  { label: "Courses & Academic", pathSuffix: "academic" },
  { label: "Automation Rules", pathSuffix: "automation" },
  { label: "Notifications Center", pathSuffix: "notifications" },
  { label: "Account Settings", pathSuffix: "settings" },
  { label: "User Profile", pathSuffix: "profile" },
  { label: "Message Campaigns", pathSuffix: "communication" },
];

function DashboardNavbar({
  theme,
  setTheme,
  user,
  role,
  open,
  setOpen,
  searchQuery = "",
  setSearchQuery,
  searchPath,
}) {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const desktopSearchRef = useRef(null);
  const [active, setActive] = useState("light");
  const [localSearch, setLocalSearch] = useState("");
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const [popupOpen, setPopupOpen] = useState(false);

  const userRole =
    typeof role === "object" ? role?.role : role || user?.role || "admin";
  const targetSearchPath = searchPath || `/${userRole}/search`;
  const normalizedPath = pathname.replace(/\/+$/, "") || "/";
  const notificationsPath = `/${userRole}/notifications`;
  const communicationPath = `/${userRole}/communication`;
  const profilePath = `/${userRole}/profile`;

  const isNotificationsActive =
    normalizedPath === notificationsPath ||
    normalizedPath.startsWith(`${notificationsPath}/`);
  const isMessagesActive =
    normalizedPath === communicationPath ||
    normalizedPath.startsWith(`${communicationPath}/`);
  const isSearchRoute = normalizedPath.endsWith("/search");
  const currentTheme = theme ?? active;
  const currentSearch =
    setSearchQuery !== undefined ? searchQuery : localSearch;

  const filteredItems = useMemo(() => {
    const q = currentSearch.trim().toLowerCase();
    if (!q) return SEARCH_DESTINATIONS;
    return SEARCH_DESTINATIONS.filter((item) =>
      item.label.toLowerCase().includes(q),
    );
  }, [currentSearch]);

  useEffect(() => {
    if (!popupOpen) return;
    const handleOutside = (e) => {
      if (
        desktopSearchRef.current &&
        !desktopSearchRef.current.contains(e.target)
      )
        setPopupOpen(false);
    };
    const handleEscape = (e) => {
      if (e.key === "Escape") setPopupOpen(false);
    };
    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [popupOpen]);

  const handleSearchChange = (val) => {
    setSearchQuery ? setSearchQuery(val) : setLocalSearch(val);
    setPopupOpen(true);
  };
  const handleSelectItem = (item) => {
    if (!item) return;
    setPopupOpen(false);
    navigate(`/${userRole}/${item.pathSuffix}`);
  };
  const handleSearchSubmit = () => {
    if (filteredItems.length > 0) {
      handleSelectItem(filteredItems[0]);
      return;
    }
    const params = new URLSearchParams();
    if (currentSearch.trim()) params.set("q", currentSearch.trim());
    const qs = params.toString();
    setPopupOpen(false);
    navigate(qs ? `${targetSearchPath}?${qs}` : targetSearchPath);
  };
  const handleMobileSearchOpen = () => {
    setMobileSearchOpen(true);
    const params = new URLSearchParams();
    if (currentSearch.trim()) params.set("q", currentSearch.trim());
    const qs = params.toString();
    navigate(qs ? `${targetSearchPath}?${qs}` : targetSearchPath);
  };
  const handleMobileSearchClose = () => {
    setMobileSearchOpen(false);
    if (isSearchRoute) navigate(-1);
  };
  const handleSelectTheme = (next) => {
    setActive(next);
    setTheme?.(next);
  };

  return (
    <motion.nav
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: "spring", stiffness: 320, damping: 28 }}
      className="w-full h-19 bg-navbar-bg border-b border-navbar-border shadow-navbar flex items-center justify-between py-3 px-4 sticky top-0 z-20 transition-colors duration-200"
    >
      {mobileSearchOpen ? (
        <div className="flex sm:hidden items-center gap-2 w-full">
          <motion.button
            whileTap={{ scale: 0.92 }}
            aria-label="Close mobile search"
            onClick={handleMobileSearchClose}
            className="rounded-full w-10 h-10 flex items-center justify-center text-navbar-icon hover:bg-navbar-icon-hover-bg hover:text-navbar-icon-hover cursor-pointer shrink-0"
          >
            <ArrowLeft strokeWidth={2.2} size={20} />
          </motion.button>
          <div className="flex-1 min-w-0">
            <SearchInput
              value={currentSearch}
              onChange={handleSearchChange}
              onSearch={handleSearchSubmit}
            />
          </div>
        </div>
      ) : (
        <>
          <span className="hidden tracking-wide text-page-title text-primary-text md:block font-bold font-mono text-center px-4">
            Dashboard
          </span>
          <div className="flex items-center gap-3 min-w-0">
            <motion.button
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.92 }}
              aria-label="Open navigation menu"
              onClick={() => setOpen(true)}
              className="hidden sm:flex md:hidden bg-transparent rounded-full w-11 h-11 justify-center items-center text-navbar-icon hover:bg-navbar-icon-hover-bg hover:text-navbar-icon-hover cursor-pointer shrink-0"
            >
              <Menu strokeWidth={2.2} size={23} />
            </motion.button>
            {!open && (
              <div
                onClick={() => navigate(`/${userRole}/dashboard`)}
                className="flex sm:hidden items-center gap-2.5 shrink-0 cursor-pointer"
              >
                <img
                  src={sacpNewLogo}
                  alt="SACP"
                  className="w-10 h-10 object-contain shrink-0"
                />
                <span className="text-brand-wordmark text-brand-text-SAC whitespace-nowrap">
                  S<span className="lam">Λ</span>C
                  <span className="text-brand-text-P">P</span>
                </span>
              </div>
            )}
          </div>

          <div
            ref={desktopSearchRef}
            onClick={() => setPopupOpen(true)}
            onFocus={() => setPopupOpen(true)}
            className="relative hidden sm:flex sm:max-w-sm md:max-w-xs lg:max-w-sm 2xl:max-w-lg w-full min-w-0 mx-3"
          >
            <SearchInput
              value={currentSearch}
              onChange={handleSearchChange}
              onSearch={handleSearchSubmit}
            />
            <AnimatePresence>
              {popupOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 6, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 4, scale: 0.98 }}
                  transition={{ duration: 0.16, ease: "easeOut" }}
                  className="card search-popup-scroll absolute top-full left-0 right-0 mt-2 p-3 z-50"
                >
                  <div className="flex items-center justify-between gap-2 pb-2 mb-1.5 border-b border-navbar-border">
                    <span className="text-xs font-semibold text-secondary-text">
                      {currentSearch.trim()
                        ? `Matching "${currentSearch.trim()}"`
                        : "Quick search destinations"}
                    </span>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setPopupOpen(false);
                      }}
                      className="p-1 rounded-lg text-muted-text hover:text-primary-text cursor-pointer"
                    >
                      <X size={14} />
                    </button>
                  </div>
                  <div className="max-h-66 overflow-y-auto pr-0.5 flex flex-col gap-1">
                    {filteredItems.length > 0 ? (
                      filteredItems.map((item) => (
                        <button
                          key={item.label}
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleSelectItem(item);
                          }}
                          className="w-full min-h-11 flex items-center justify-between px-3 py-2.5 rounded-lg text-xs font-medium text-primary-text hover:bg-navbar-icon-hover-bg cursor-pointer transition-colors shrink-0"
                        >
                          <span>{item.label}</span>
                          <ArrowUpRight size={14} className="text-muted-text" />
                        </button>
                      ))
                    ) : (
                      <div className="px-3 py-4 text-center text-xs text-muted-text">
                        No matching items
                      </div>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="flex gap-2 md:gap-3 items-center justify-end shrink-0">
            <div
              role="group"
              aria-label="Theme switcher"
              className="relative rounded-full lg:w-28 lg:h-11 p-1 items-center bg-navbar-switch-bg border border-navbar-border shadow-navbar-switch transition-colors duration-200 shrink-0 hidden lg:flex"
            >
              {["light", "dark"].map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => handleSelectTheme(t)}
                  aria-label={`${t} theme`}
                  aria-pressed={currentTheme === t}
                  className={`relative w-1/2 h-full ${t === "light" ? "rounded-l-full" : "rounded-r-full"} flex justify-center items-center cursor-pointer transition-colors duration-200 ${currentTheme === t ? "text-inverse" : "text-navbar-icon hover:text-navbar-icon-hover"}`}
                >
                  {currentTheme === t && (
                    <motion.span
                      layoutId="themeActiveThumb"
                      transition={{
                        type: "spring",
                        stiffness: 420,
                        damping: 30,
                      }}
                      className="absolute inset-0 rounded-full bg-navbar-switch-active-bg shadow-navbar-switch-active"
                    />
                  )}
                  <span className="relative z-10 inline-flex">
                    {t === "light" ? (
                      <Sun
                        strokeWidth={2.2}
                        size={20}
                        className={
                          currentTheme === "light" ? "fill-current" : ""
                        }
                      />
                    ) : (
                      <Moon
                        strokeWidth={2.2}
                        size={20}
                        className={
                          currentTheme === "dark" ? "fill-current" : ""
                        }
                      />
                    )}
                  </span>
                </button>
              ))}
            </div>

            <div className="flex md:gap-3 items-center justify-end">
              <motion.button
                whileHover={{ scale: 1.06 }}
                whileTap={{ scale: 0.92 }}
                aria-label="Search"
                onClick={handleMobileSearchOpen}
                className="flex sm:hidden rounded-full w-11 h-11 justify-center items-center text-navbar-icon hover:bg-navbar-icon-hover-bg hover:text-navbar-icon-hover cursor-pointer shrink-0"
              >
                <Search strokeWidth={2.2} size={21} />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.06 }}
                whileTap={{ scale: 0.92 }}
                aria-label="Notifications"
                onClick={() => navigate(notificationsPath)}
                className={`group flex rounded-full w-11 h-11 justify-center items-center cursor-pointer shrink-0 ${isNotificationsActive ? "bg-navbar-icon-hover-bg text-navbar-icon-hover ring-1 ring-navbar-border shadow-navbar-icon-hover" : "bg-transparent text-navbar-icon hover:bg-navbar-icon-hover-bg hover:text-navbar-icon-hover hover:shadow-navbar-icon-hover"}`}
              >
                <span className="inline-flex group-hover:animate-bell-wiggle">
                  <Bell
                    strokeWidth={isNotificationsActive ? 2.4 : 2}
                    size={21}
                    className={isNotificationsActive ? "fill-current/15" : ""}
                  />
                </span>
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.06, y: -1 }}
                whileTap={{ scale: 0.92 }}
                aria-label="Messages"
                onClick={() => navigate(communicationPath)}
                className={`hidden sm:flex rounded-full w-11 h-11 justify-center items-center cursor-pointer shrink-0 ${isMessagesActive ? "bg-navbar-icon-hover-bg text-navbar-icon-hover ring-1 ring-navbar-border shadow-navbar-icon-hover" : "bg-transparent text-navbar-icon hover:bg-navbar-icon-hover-bg hover:text-navbar-icon-hover hover:shadow-navbar-icon-hover"}`}
              >
                <MessageCircle
                  strokeWidth={isMessagesActive ? 2.4 : 2}
                  size={21}
                  className={isMessagesActive ? "fill-current/15" : ""}
                />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                aria-label="Open profile"
                onClick={() => navigate(profilePath)}
                className="sm:flex hidden items-center gap-2 rounded-full pl-1 pr-2 h-11 justify-center cursor-pointer hover:bg-navbar-avatar-hover-bg shrink-0"
              >
                <img
                  src={
                    user?.avatar ||
                    "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80"
                  }
                  alt={user?.name || "User avatar"}
                  className="w-9 h-9 rounded-full object-cover border border-navbar-avatar-border ring-2 ring-navbar-avatar-ring shrink-0"
                />
              </motion.button>
            </div>
          </div>
        </>
      )}
    </motion.nav>
  );
}

export default DashboardNavbar;
