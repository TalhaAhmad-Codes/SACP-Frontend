import { Search, BellIcon, MessageCircleIcon } from "lucide-react";

// Helper component if you don't have CircleSmall globally
const CircleSmall = ({ className }) => (
  <span className={`inline-block ${className}`} />
);

function DashboardNavbar({ onToggleSidebar }) {
  return (
    <nav className="w-full h-19 bg-white dark:bg-slate-800 shadow-sm border-b border-gray-200 dark:border-slate-700 flex justify-between items-center py-3 px-6 sticky top-0 z-30 transition-colors duration-200 ">
      {/* Left Badge */}
      <div className="hidden md:flex w-fit bg-slate-100 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 items-center justify-center py-1.5 px-4 rounded-2xl gap-2">
        <CircleSmall className="h-4 w-4 rounded-full bg-blue-500" />
        <h3 className="text-sm font-semibold whitespace-nowrap text-slate-700 dark:text-slate-200 tracking-wide">
          fall-2024 CS
        </h3>
      </div>

      {/* Mobile Hamburger */}
      <button
        className="md:hidden bg-white dark:bg-slate-700 p-2 cursor-pointer hover:bg-gray-100 dark:hover:bg-slate-600 rounded-lg text-blue-600 shadow-sm"
        onClick={onToggleSidebar}
      >
        ☰
      </button>

      {/* Right Utility Icons */}
      <div className="flex gap-1 md:gap-5 items-center ">
        <div className="flex justify-between items-center bg-white dark:bg-slate-700/50 rounded-xl w-60 md:w-100 h-9 shadow-sm border border-gray-200 dark:border-slate-600 dark:text-slate-200 overflow-hidden">
          <input
            className="outline-none w-full bg-transparent text-sm dark:text-slate-200 placeholder:text-gray-400 dark:placeholder:text-slate-400 px-5"
            type="search"
            placeholder="Search Text"
          />
          <div className="h-full flex justify-center items-center border-l border-gray-200 dark:border-slate-600 cursor-pointer w-12 bg-gray-50 dark:bg-slate-700">
            <Search size={20} className="text-gray-400" />
          </div>
        </div>

        <div className="rounded-full w-10 h-10 flex justify-center items-center bg-transparent text-slate-600 dark:text-slate-300 dark:hover:bg-slate-700/70 hover:bg-gray-100/60 hover:text-gray-500 cursor-pointer transition-colors duration-200">
          <BellIcon strokeWidth={2.25} className="w-5 h-5 dark:text-slate-400" />
        </div>
        <div className="hidden sm:flex bg-transparent rounded-full w-10 h-10 justify-center items-center text-slate-600 hover:bg-gray-100/60 hover:text-gray-500 dark:hover:bg-slate-700/70 cursor-pointer transition-colors duration-200">
          <MessageCircleIcon strokeWidth={2.25} className="w-5 h-5 dark:text-slate-400" />
        </div>
        <div className="bg-blue-600 text-white font-semibold rounded-full w-9 h-9 flex justify-center items-center text-sm shadow-sm">
          R
        </div>
        <div className="hidden sm:flex flex-col">
          <span className="text-sm font-semibold leading-tight dark:text-slate-200">Raza</span>
          <span className="text-xs text-gray-500 dark:text-slate-400">@gmail.com</span>
        </div>
      </div>
    </nav>
  );
}

export default DashboardNavbar;