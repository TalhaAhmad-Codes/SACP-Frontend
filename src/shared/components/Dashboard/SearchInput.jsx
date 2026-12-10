// src/shared/components/Dashboard/SearchInput.jsx
import { Search } from "lucide-react";
import { motion } from "framer-motion";

function SearchInput({ value, onChange, onSearch, placeholder = "Search for anything...", isCollapsed = false, onExpand, className = "" }) {
  const handleKeyDown = (e) => { if (e.key === "Enter" && value.trim()) { e.preventDefault(); onSearch(value.trim()); } };

  if (isCollapsed) {
    return (
      <motion.button type="button" whileHover={{ scale: 1.06 }} whileTap={{ scale: 0.94 }} onClick={onExpand} aria-label="Expand Search" className="group relative flex items-center justify-center w-full h-10 rounded-lg transition-colors duration-200 cursor-pointer text-search-input-icon hover:text-search-input-icon-hover hover:bg-search-input-collapsed-hover-bg">
        <Search size={20} strokeWidth={2.5} />
      </motion.button>
    );
  }

  return (
    <div className={`relative flex items-center w-full ${className}`}>
      <motion.button type="button" whileTap={{ scale: 0.9 }} aria-label="Run search" onClick={() => value.trim() && onSearch(value.trim())} className="absolute left-2.5 p-1 cursor-pointer z-10 transition-colors text-search-input-icon hover:text-search-input-icon-hover">
        <Search size={16} strokeWidth={2.2} />
      </motion.button>
      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder={placeholder}
        className="w-full h-9 pl-9 pr-4 rounded-xl border outline-none transition-all duration-200 bg-search-input-bg border-search-input-border text-search-input-text placeholder:text-search-input-placeholder text-search-input focus:bg-search-input-bg-focus focus:border-search-input-border-focus focus:ring-2 focus:ring-search-input-ring-focus"
      />
    </div>
  );
}

export default SearchInput;