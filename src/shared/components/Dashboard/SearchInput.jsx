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

  if (isCollapsed) {
    return (
      <motion.button
        type="button"
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.94 }}
        onClick={onExpand}
        aria-label="Expand Search"
        style={{
          color: "var(--color-search-input-collapsed)",
          boxShadow: "var(--shadow-search-input)",
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.backgroundColor = "var(--color-search-input-collapsed-hover-bg)";
          e.currentTarget.style.color = "var(--color-search-input-collapsed-hover-text)";
          e.currentTarget.style.boxShadow = "var(--shadow-search-input-collapsed-hover)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.backgroundColor = "";
          e.currentTarget.style.color = "var(--color-search-input-collapsed)";
          e.currentTarget.style.boxShadow = "var(--shadow-search-input)";
        }}
        className="group relative flex items-center justify-center w-full h-10 rounded-lg transition-colors duration-200 cursor-pointer"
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
        style={{ color: "var(--color-search-input-icon)" }}
        onMouseEnter={(e) => {
          e.currentTarget.style.color = "var(--color-search-input-icon-hover)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.color = "var(--color-search-input-icon)";
        }}
        className="absolute left-2.5 p-1 cursor-pointer z-10 transition-colors"
      >
        <Search size={16} strokeWidth={2.2} />
      </motion.button>
      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder={placeholder}
        style={{
          backgroundColor: "var(--color-search-input-bg)",
          borderColor: "var(--color-search-input-border)",
          color: "var(--color-search-input-text)",
          fontSize: "var(--text-search-input)",
          boxShadow: "var(--shadow-search-input)",
        }}
        onMouseEnter={(e) => {
          if (document.activeElement !== e.currentTarget) {
            e.currentTarget.style.borderColor = "var(--color-search-input-hover-border)";
          }
        }}
        onMouseLeave={(e) => {
          if (document.activeElement !== e.currentTarget) {
            e.currentTarget.style.borderColor = "var(--color-search-input-border)";
          }
        }}
        onFocus={(e) => {
          e.currentTarget.style.backgroundColor = "var(--color-search-input-bg-focus)";
          e.currentTarget.style.borderColor = "var(--color-search-input-border-focus)";
          e.currentTarget.style.boxShadow = "0 0 0 2px var(--color-search-input-ring-focus)";
        }}
        onBlur={(e) => {
          e.currentTarget.style.backgroundColor = "var(--color-search-input-bg)";
          e.currentTarget.style.borderColor = "var(--color-search-input-border)";
          e.currentTarget.style.boxShadow = "var(--shadow-search-input)";
        }}
        className="w-full h-9 pl-9 pr-4 rounded-xl border outline-none transition-all duration-200"
      />
    </div>
  );
}

export default SearchInput;