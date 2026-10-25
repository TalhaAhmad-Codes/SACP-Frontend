import { ChevronLeft } from "lucide-react";
import Links from "./NavLinks";

const Sidebar = ({ open, setOpen }) => {
  return (
    <>
      {/* Backdrop overlay for mobile when sidebar is open */}
      {open && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={() => setOpen(false)}
        />
      )}

      {/* Sidebar Drawer */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 bg-white dark:bg-slate-800 border-r border-gray-200 dark:border-slate-700 transition-all duration-300 ease-in-out flex flex-col ${
          open 
            ? "translate-x-0 w-72 md:w-72" 
            : "-translate-x-full md:translate-x-0 md:w-20"
        }`}
      >
        {/* Toggle Button */}
        <button
          type="button"
          className="hidden md:block absolute top-6 -right-3.5 z-50 rounded-full p-1 hover:cursor-pointer bg-white dark:bg-slate-800 border-2 border-slate-100 dark:border-slate-600 shadow-md transition-colors duration-300 focus:outline-none"
          onClick={() => setOpen(!open)}
          aria-label="Toggle Sidebar"
        >
          <ChevronLeft
            size={18}
            strokeWidth={3}
            className={` text-slate-700 dark:text-slate-200 transition-transform duration-500 ease-in-out ${
              !open ? "rotate-180" : "rotate-0"
            }`}
          />
        </button>

        {/* Header Space */}
        <div className="w-full py-6 px-4 flex items-center justify-center border-b border-b-slate-100 dark:border-b-slate-700">
          <h2 className="font-bold text-xl text-blue-600 dark:text-blue-400">
            {open ? "ACADEMIC" : "AC"}
          </h2>
        </div>

        {/* Links Navigation */}
        <div className="h-full ">
          <Links open={open} setOpen={setOpen} />
        </div>
      </aside>
    </>
  );
};

export default Sidebar;