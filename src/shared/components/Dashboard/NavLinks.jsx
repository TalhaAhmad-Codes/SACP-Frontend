// src/shared/components/Dashboard/NavLinks.jsx
import { bottomMenu, menu } from "./menu.jsx";
import {  NavLink } from "react-router-dom";
import { LogOut } from "lucide-react";

const Links = ({ open, setOpen }) => {
const logout={
  id: "logout",
  title: "Log Out",
  icon: <LogOut size={30} strokeWidth={2.25} />,
  path: "/login",
  role: ["admin", "faculty", "student"],
}
  const FloatingLabel = ({ title }) => {
    return (
      <div className="absolute left-full top-1/2 -translate-y-1/2 translate-x-5 ml-3 px-3 py-1.5 rounded-xl bg-slate-800 text-white text-sm font-medium whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none z-50 shadow-md">
        {title}
      </div>
    );
  };

  // Role ke hisab se filter karo - Yehi tum miss kar rahe the
  // const filteredMenu = menu.filter((item) => item.role.includes(user?.role));
  // const filteredBottom = bottomMenu.filter((item) => item.role.includes(user?.role) && item.id !== "logout");

  const renderItem = (item) => {
    return (
      <li key={item.id} className="flex justify-center items-center">
        <NavLink
          to={item.path}
          onClick={() => {
            if (window.innerWidth < 768) {
              setTimeout(() => setOpen(false), 200);
            }
          }}
          className={({ isActive }) => {
            // isActive ka use karo, khud activeId mat banao
            if (open) {
              return isActive
                ? "bg-blue-200 text-blue-600 font-semibold p-4 cursor-pointer duration-300 transition-colors active:scale-90 border-r-3 border-l-blue-600 dark:bg-slate-700 dark:text-white justify-center items-center w-full"
                : "hover:bg-blue-200/40 hover:text-blue-500 font-semibold p-3 cursor-pointer duration-300 text-slate-400 active:scale-90 transition-colors dark:hover:bg-slate-600 dark:hover:text-white justify-center items-center w-full";
            } else {
              return isActive
                ? "bg-blue-200/60 text-blue-600 font-semibold rounded-2xl p-4 cursor-pointer duration-300 transition-colors active:scale-90  dark:bg-slate-700 dark:text-white relative group flex justify-center items-center"
                : "hover:bg-blue-200/40 hover:text-blue-500 font-semibold rounded-2xl p-4 cursor-pointer duration-300 text-slate-400 transition-colors active:scale-90  dark:hover:bg-slate-600 dark:hover:text-white relative group flex justify-center items-center";
            }
          }}
        >
          {open ? (

            <div className="flex gap-4 items-center transition-all duration-300 tracking-normal translate-x-5">
              {item.icon}
              <span className="text-xl whitespace-nowrap">{item.title}</span>
            </div>
          ) : (
            <>
              {item.icon}
              <FloatingLabel title={item.title} />
            </>
          )}
        </NavLink>
      </li>
    );
  };

  return (
    <nav className="flex flex-col justify-between h-full py-4 transition-all duration-300 grow">
      <ul className="flex flex-col gap-4">
        {menu.map((item) => renderItem(item))}
      </ul>

      <ul className="flex flex-col gap-3 mt-auto">
        {bottomMenu.map((item) => renderItem(item))}

        {/* Logout - Ye NavLink nahi hai, ye button hai */}
        
            {/* className="hover:bg-red-100 hover:text-red-500 font-semibold rounded-2xl p-4 cursor-pointer duration-300 text-slate-400 transition-colors active:scale-90 flex justify-center items-center w-full" */}
          
            {/* <div className="flex gap-4 items-center">
              <LogOut size={30} strokeWidth={2.25} />
              {open && <span className="text-xl whitespace-nowrap">Log Out</span>}
            </div> */}
          <div>
            {renderItem(logout)}
          </div>
      </ul>
    </nav>
  );
};

export default Links;