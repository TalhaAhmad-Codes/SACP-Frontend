import { BellIcon, MessageCircleIcon, Sun, Moon, Menu, Search } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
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

  const userRole = typeof role === "object" ? role?.role : role || user?.role || "admin";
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
    navigate(queryString ? `${targetSearchPath}?${queryString}` : targetSearchPath);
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
    <nav className="w-full h-19 bg-navbar-bg border-b border-navbar-border shadow-navbar flex items-center justify-between py-3 px-4 sticky top-0 z-20 transition-colors duration-200">
      {/* Left: Menu Button (hidden at lg+) + Brand Logo & Name right after it */}
      <div className="flex items-center gap-3 min-w-0">
        <button
          type="button"
          aria-label="Open navigation menu"
          onClick={() => setOpen(true)}
          className="hidden sm:flex lg:hidden bg-transparent rounded-full w-11 h-11 justify-center items-center text-navbar-icon hover:bg-navbar-icon-hover-bg hover:text-navbar-icon-hover hover:shadow-navbar-icon-hover cursor-pointer transition-all duration-200 shrink-0"
        >
          <Menu strokeWidth={2.2} size={23} />
        </button>

        {/* Larger SACP Logo + Brand Name right next to Menu */}
        {!open && (
          <div className="flex lg:hidden items-center gap-2.5 shrink-0">
            <img
              src={sacpNewLogo}
              alt="SACP"
              className="w-10 h-10 object-contain shrink-0"
            />
            <span className="brand text-brand-wordmark text-brand-text-SAC whitespace-nowrap">
              S<span className="lam">Λ</span>C
              <span className="text-brand-text-P">P</span>
            </span>
          </div>
        )}
      </div>

      {/* Middle: Full Search Input from md to lg */}
      {!open && (
        <div className="flex items-center justify-end flex-1 max-w-sm mx-3 lg:hidden grow">
          <div className="relative hidden md:flex lg:hidden items-center w-full h-10">
            <button
              type="button"
              aria-label="Run search"
              onClick={() => goToSearchPage(currentSearch)}
              className="absolute left-2.5 p-1 text-navbar-icon hover:text-navbar-icon-hover cursor-pointer"
            >
              <Search size={16} strokeWidth={2.2} />
            </button>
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
          className="rounded-full lg:w-28 lg:h-11 p-1 items-center bg-navbar-switch-bg border border-navbar-border shadow-navbar-switch transition-colors duration-200 shrink-0 hidden lg:flex"
        >
          <button
            type="button"
            onClick={() => handleSelectTheme("light")}
            aria-label="Light theme"
            aria-pressed={currentTheme === "light"}
            className={`w-1/2 h-full rounded-l-full flex justify-center items-center cursor-pointer transition-all duration-200 ${
              currentTheme === "light"
                ? "bg-navbar-switch-active-bg text-inverse shadow-navbar-switch-active"
                : "text-navbar-icon hover:bg-navbar-icon-hover-bg hover:text-navbar-icon-hover"
            }`}
          >
            <Sun
              strokeWidth={2.2}
              size={20}
              className={currentTheme === "light" ? "fill-current" : ""}
            />
          </button>

          <button
            type="button"
            onClick={() => handleSelectTheme("dark")}
            aria-label="Dark theme"
            aria-pressed={currentTheme === "dark"}
            className={`w-1/2 h-full rounded-r-full flex justify-center items-center cursor-pointer transition-all duration-200 ${
              currentTheme === "dark"
                ? "bg-navbar-switch-active-bg text-inverse shadow-navbar-switch-active"
                : "text-navbar-icon hover:bg-navbar-icon-hover-bg hover:text-navbar-icon-hover"
            }`}
          >
            <Moon
              strokeWidth={2.2}
              size={20}
              className={currentTheme === "dark" ? "fill-current" : ""}
            />
          </button>
        </div>

        <div className="flex md:gap-3 items-center justify-end">
          {/* Mobile Search Icon Button -> Opens Search Page */}
          <button
            type="button"
            aria-label="Search"
            onClick={() => goToSearchPage(currentSearch)}
            className="flex md:hidden rounded-full w-11 h-11 justify-center items-center text-navbar-icon hover:bg-navbar-icon-hover-bg hover:text-navbar-icon-hover hover:shadow-navbar-icon-hover cursor-pointer transition-all duration-200 shrink-0"
          >
            <Search strokeWidth={2.2} size={21} />
          </button>

          {/* Notifications */}
          <button
            type="button"
            aria-label="Notifications"
            onClick={() => navigate(`/${userRole}/notifications`)}
            className="flex bg-transparent rounded-full w-11 h-11 justify-center items-center text-navbar-icon hover:bg-navbar-icon-hover-bg hover:text-navbar-icon-hover hover:shadow-navbar-icon-hover cursor-pointer transition-all duration-200 shrink-0"
          >
            <BellIcon strokeWidth={2} size={21} />
          </button>

          {/* Messages */}
          <button
            type="button"
            aria-label="Messages"
            onClick={() => navigate(`/${userRole}/communication`)}
            className="hidden sm:flex bg-transparent rounded-full w-11 h-11 justify-center items-center text-navbar-icon hover:bg-navbar-icon-hover-bg hover:text-navbar-icon-hover hover:shadow-navbar-icon-hover cursor-pointer transition-all duration-200 shrink-0"
          >
            <MessageCircleIcon strokeWidth={2} size={21} />
          </button>

          {/* User Avatar -> Navigates to Profile Page */}
          <button
            type="button"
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
          </button>
        </div>
      </div>
    </nav>
  );
}

export default DashboardNavbar;
