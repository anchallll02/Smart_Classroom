import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import {
  FaTachometerAlt,
  FaTasks,
  FaCog,
  FaMedal,
  FaBook,
  FaClipboard,
  FaCalendarCheck,
  FaAngleDoubleLeft,
  FaAngleDoubleRight,
} from "react-icons/fa";

const Sidebar = () => {
  const [collapsed, setCollapsed] = useState(false);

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
    <aside
      className={`bg-slate-800 text-white min-h-screen fixed top-0 left-0 shadow-lg transition-all duration-300
        ${collapsed ? "w-20" : "w-64"}
      `}
    >
      {/* Header + Toggle Button */}
      <div className="flex justify-between items-center p-4 border-b border-slate-700 relative">
        {!collapsed && <span className="text-2xl font-bold">Menu</span>}

        {/* Floating Toggle Button */}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="absolute -right-4 top-1/2 transform -translate-y-1/2 bg-slate-800 border border-slate-600 p-2 rounded-full shadow-lg text-white hover:bg-teal-500 transition-all duration-300 z-50"
        >
          {collapsed ? <FaAngleDoubleRight /> : <FaAngleDoubleLeft />}
        </button>
      </div>

      {/* Menu Items */}
      <ul className="mt-4 flex flex-col gap-2">
        {menuItems.map((item, index) => (
          <li key={index}>
            <NavLink
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-md transition-colors hover:bg-slate-700 ${
                  isActive ? "bg-slate-700" : ""
                }`
              }
            >
              <span className="text-lg">{item.icon}</span>
              {!collapsed && <span className="font-medium">{item.name}</span>}
            </NavLink>
          </li>
        ))}
      </ul>
    </aside>
  );
};

export default Sidebar;