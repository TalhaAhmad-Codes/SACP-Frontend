import {
  BellIcon,
  MessageCircleIcon,
  Sun,
  Moon,
  Menu,
  Search,
} from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import sacpNewLogo from "../../../assets/sacp-new-logo.svg";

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
  const [active, setActive] = useState("light");
  const [localSearch, setLocalSearch] = useState("");

  const userRole =
    typeof role === "object" ? role?.role : role || user?.role || "admin";
  const targetSearchPath = searchPath || `/${userRole}/search`;
  const profilePath = `/${userRole}/profile`;

  const currentTheme = theme ?? active;
  const currentSearch = setSearchQuery ? searchQuery : localSearch;

  const handleSearchChange = (e) => {
    const value = e.target.value;
    if (setSearchQuery) {
      setSearchQuery(value);
    } else {
      setLocalSearch(value);
    }
  };

  const goToSearchPage = (queryValue = currentSearch) => {
    const trimmed = queryValue.trim();
    const params = new URLSearchParams();
    if (trimmed) {
      params.set("q", trimmed);
    }
    const queryString = params.toString();
    navigate(
      queryString ? `${targetSearchPath}?${queryString}` : targetSearchPath
    );
  };

  const handleSearchKeyDown = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      goToSearchPage(currentSearch);
    }
  };

  const handleSelectTheme = (nextTheme) => {
    setActive(nextTheme);
    setTheme?.(nextTheme);
  };

  return (
    <motion.nav
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: "spring", stiffness: 320, damping: 28 }}
      className="w-full h-19 bg-navbar-bg border-b border-navbar-border shadow-navbar flex items-center justify-between py-3 px-4 sticky top-0 z-20 transition-colors duration-200"
    >
      <motion.span
        initial={{ opacity: 0, y: -6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25, delay: 0.05 }}
        className="hidden tracking-wide text-page-title  text-primary-text  lg:block font-bold font-mono text-center px-4"
      >
        Dashboard
      </motion.span>
      {/* Left: Menu Button (hidden at lg+) + Brand Logo & Name right after it */}
      <div className="flex items-center gap-3 min-w-0">
        <motion.button
          type="button"
          whileHover={{ scale: 1.06 }}
          whileTap={{ scale: 0.92 }}
          aria-label="Open navigation menu"
          onClick={() => setOpen(true)}
          className="hidden sm:flex lg:hidden bg-transparent rounded-full w-11 h-11 justify-center items-center text-navbar-icon hover:bg-navbar-icon-hover-bg hover:text-navbar-icon-hover hover:shadow-navbar-icon-hover cursor-pointer transition-colors duration-200 shrink-0"
        >
          <Menu strokeWidth={2.2} size={23} />
        </motion.button>

        {/* Larger SACP Logo + Brand Name right next to Menu */}
        {!open && (
          <motion.div
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => navigate(`/${userRole}/dashboard`)}
            className="flex sm:hidden items-center gap-2.5 shrink-0 cursor-pointer"
          >
            <img
              src={sacpNewLogo}
              alt="SACP"
              className="w-10 h-10 object-contain shrink-0"
            />
            <span className="brand text-brand-wordmark text-brand-text-SAC whitespace-nowrap">
              S<span className="lam">Λ</span>C
              <span className="text-brand-text-P">P</span>
            </span>
          </motion.div>
        )}
      </div>

      {/* Middle: Full Search Input from md to lg */}
      {!open && (
        <div className="flex items-center justify-end flex-1 max-w-sm mx-3 lg:hidden grow">
          <div className="relative hidden md:flex lg:hidden items-center w-full h-10">
            <motion.button
              type="button"
              whileTap={{ scale: 0.9 }}
              aria-label="Run search"
              onClick={() => goToSearchPage(currentSearch)}
              className="absolute left-2.5 p-1 text-navbar-icon hover:text-navbar-icon-hover cursor-pointer"
            >
              <Search size={16} strokeWidth={2.2} />
            </motion.button>
            <input
              type="search"
              value={currentSearch}
              onChange={handleSearchChange}
              onKeyDown={handleSearchKeyDown}
              placeholder="Search for anything..."
              className="w-full h-10 pl-9 pr-4 rounded-xl bg-navbar-search-bg border border-navbar-border focus:border-navbar-search-border-focus focus:bg-navbar-search-bg-focus focus:ring-2 focus:ring-navbar-search-ring text-navbar-input text-navbar-search-text placeholder:text-navbar-search-placeholder outline-none transition-all duration-200"
            />
          </div>
        </div>
      )}

      {/* Right: Theme Switcher + Search (mobile) + Notifications + Messages + Avatar */}
      <div className="flex gap-2 md:gap-3 items-center justify-end shrink-0">
        {/* Light / Dark Segmented Pill */}
        <div
          role="group"
          aria-label="Theme switcher"
          className="relative rounded-full lg:w-28 lg:h-11 p-1 items-center bg-navbar-switch-bg border border-navbar-border shadow-navbar-switch transition-colors duration-200 shrink-0 hidden lg:flex"
        >
          <button
            type="button"
            onClick={() => handleSelectTheme("light")}
            aria-label="Light theme"
            aria-pressed={currentTheme === "light"}
            className={`relative w-1/2 h-full rounded-l-full flex justify-center items-center cursor-pointer transition-colors duration-200 ${
              currentTheme === "light"
                ? "text-inverse"
                : "text-navbar-icon hover:text-navbar-icon-hover"
            }`}
          >
            {currentTheme === "light" && (
              <motion.span
                layoutId="themeActiveThumb"
                transition={{ type: "spring", stiffness: 420, damping: 30 }}
                className="absolute inset-0 rounded-full bg-navbar-switch-active-bg shadow-navbar-switch-active"
              />
            )}
            <motion.span
              animate={{ rotate: currentTheme === "light" ? 0 : -25 }}
              transition={{ type: "spring", stiffness: 350, damping: 20 }}
              className="relative z-10 inline-flex"
            >
              <Sun
                strokeWidth={2.2}
                size={20}
                className={currentTheme === "light" ? "fill-current" : ""}
              />
            </motion.span>
          </button>

          <button
            type="button"
            onClick={() => handleSelectTheme("dark")}
            aria-label="Dark theme"
            aria-pressed={currentTheme === "dark"}
            className={`relative w-1/2 h-full rounded-r-full flex justify-center items-center cursor-pointer transition-colors duration-200 ${
              currentTheme === "dark"
                ? "text-inverse"
                : "text-navbar-icon hover:text-navbar-icon-hover"
            }`}
          >
            {currentTheme === "dark" && (
              <motion.span
                layoutId="themeActiveThumb"
                transition={{ type: "spring", stiffness: 420, damping: 30 }}
                className="absolute inset-0 rounded-full bg-navbar-switch-active-bg shadow-navbar-switch-active"
              />
            )}
            <motion.span
              animate={{ rotate: currentTheme === "dark" ? 0 : 25 }}
              transition={{ type: "spring", stiffness: 350, damping: 20 }}
              className="relative z-10 inline-flex"
            >
              <Moon
                strokeWidth={2.2}
                size={20}
                className={currentTheme === "dark" ? "fill-current" : ""}
              />
            </motion.span>
          </button>
        </div>

        <div className="flex md:gap-3 items-center justify-end">
          {/* Mobile Search Icon Button -> Opens Search Page */}
          <motion.button
            type="button"
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.92 }}
            aria-label="Search"
            onClick={() => goToSearchPage(currentSearch)}
            className="flex md:hidden rounded-full w-11 h-11 justify-center items-center text-navbar-icon hover:bg-navbar-icon-hover-bg hover:text-navbar-icon-hover hover:shadow-navbar-icon-hover cursor-pointer transition-colors duration-200 shrink-0"
          >
            <Search strokeWidth={2.2} size={21} />
          </motion.button>

          {/* Notifications */}
          <motion.button
            type="button"
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.92 }}
            aria-label="Notifications"
            onClick={() => navigate(`/${userRole}/notifications`)}
            className="group flex bg-transparent rounded-full w-11 h-11 justify-center items-center text-navbar-icon hover:bg-navbar-icon-hover-bg hover:text-navbar-icon-hover hover:shadow-navbar-icon-hover cursor-pointer transition-colors duration-200 shrink-0"
          >
            <span className="inline-flex group-hover:animate-bell-wiggle">
              <BellIcon strokeWidth={2} size={21} />
            </span>
          </motion.button>

          {/* Messages */}
          <motion.button
            type="button"
            whileHover={{ scale: 1.06, y: -1 }}
            whileTap={{ scale: 0.92 }}
            aria-label="Messages"
            onClick={() => navigate(`/${userRole}/communication`)}
            className="hidden sm:flex bg-transparent rounded-full w-11 h-11 justify-center items-center text-navbar-icon hover:bg-navbar-icon-hover-bg hover:text-navbar-icon-hover hover:shadow-navbar-icon-hover cursor-pointer transition-colors duration-200 shrink-0"
          >
            <MessageCircleIcon strokeWidth={2} size={21} />
          </motion.button>

          {/* User Avatar -> Navigates to Profile Page */}
          <motion.button
            type="button"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            aria-label="Open profile"
            onClick={() => navigate(profilePath)}
            className="sm:flex hidden items-center gap-2 rounded-full pl-1 pr-2 h-11 justify-center cursor-pointer transition-colors duration-200 hover:bg-navbar-avatar-hover-bg shrink-0"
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
    </motion.nav>
  );
}

export default DashboardNavbar;