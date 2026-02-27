import React from "react";
import { NavLink } from "react-router-dom";
import {
  FaTachometerAlt,
  FaTasks,
  FaCog,
  FaMedal,
  FaBook,
  FaClipboard,
  FaCalendarCheck
} from "react-icons/fa";

const Sidebar = () => {
  const menuItems = [
    { name: "Dashboard", icon: <FaTachometerAlt />, path: "/dashboard" },
    { name: "Activity", icon: <FaTasks />, path: "/activity" },
    { name: "Settings", icon: <FaCog />, path: "/settings" },
    { name: "Leaderboard", icon: <FaMedal />, path: "/leaderboard" },
    { name: "My Course", icon: <FaBook />, path: "/mycourse" },
    { name: "Assignment", icon: <FaClipboard />, path: "/assignment" },
    { name: "Attendance", icon: <FaCalendarCheck />, path: "/attendance" },
  ];

  return (
    <aside className="bg-slate-800 text-white w-64 min-h-screen fixed top-0 left-0 shadow-lg">
      <div className="p-6 text-2xl font-bold border-b border-slate-700">Menu</div>
      <ul className="mt-4 flex flex-col gap-2">
        {menuItems.map((item, index) => (
          <li key={index}>
            <NavLink
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-3 px-6 py-3 rounded-md transition-colors ${
                  isActive ? "bg-slate-700" : "hover:bg-slate-700"
                }`
              }
            >
              <span className="text-lg">{item.icon}</span>
              <span className="font-medium">{item.name}</span>
            </NavLink>
          </li>
        ))}
      </ul>
    </aside>
  );
};

export default Sidebar;