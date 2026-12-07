// src/components/SearchInput.jsx
import { Search } from "lucide-react";
import { motion } from "framer-motion";

function SearchInput({
  value,
  onChange,
  onSearch,
  placeholder = "Search for anything...",
  isCollapsed = false,
  onExpand,
  className = "",
}) {
  const handleKeyDown = (e) => {
    if (e.key === "Enter" && value.trim()) {
      e.preventDefault();
      onSearch(value.trim());
    }
  };

  // Render a simple icon button when the sidebar is collapsed
  if (isCollapsed) {
    return (
      <motion.button
        type="button"
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.94 }}
        onClick={onExpand}
        aria-label="Expand Search"
        className="group relative flex items-center justify-center w-full h-10 rounded-lg text-sidebar-text-muted hover:bg-sidebar-hover hover:text-sidebar-active hover:shadow-sidebar-item-hover transition-colors duration-200 cursor-pointer"
      >
        <Search size={20} strokeWidth={2.5} />
      </motion.button>
    );
  }

  return (
    <div className={`relative flex items-center w-full ${className}`}>
      <motion.button
        type="button"
        whileTap={{ scale: 0.9 }}
        aria-label="Run search"
        onClick={() => value.trim() && onSearch(value.trim())}
        className="absolute left-2.5 p-1 text-navbar-icon hover:text-navbar-icon-hover cursor-pointer z-10"
      >
        <Search size={16} strokeWidth={2.2} />
      </motion.button>
      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder={placeholder}
        className="w-full h-9 pl-9 pr-4 rounded-xl bg-navbar-search-bg border border-navbar-border focus:border-navbar-search-border-focus focus:bg-navbar-search-bg-focus focus:ring-2 focus:ring-navbar-search-ring text-navbar-input text-navbar-search-text placeholder:text-navbar-search-placeholder outline-none transition-all duration-200 text-xs sm:text-sm"
      />
    </div>
  );
}

export default SearchInput;