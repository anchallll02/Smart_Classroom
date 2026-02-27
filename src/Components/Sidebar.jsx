import React from "react";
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
    { name: "Dashboard", icon: <FaTachometerAlt /> },
    { name: "Activity", icon: <FaTasks /> },
    { name: "Settings", icon: <FaCog /> },
    { name: "Leaderboard", icon: <FaMedal /> },
    { name: "My Course", icon: <FaBook /> },
    { name: "Assignment", icon: <FaClipboard /> },
    { name: "Attendance", icon: <FaCalendarCheck /> },
  ];

  return (
    <aside className="bg-slate-800 text-white w-64 min-h-screen fixed top-0 left-0 shadow-lg">
      <div className="p-6 text-2xl font-bold border-b border-slate-700">
        Menu
      </div>
      <ul className="mt-4 flex flex-col gap-2">
        {menuItems.map((item, index) => (
          <li
            key={index}
            className="flex items-center gap-3 px-6 py-3 cursor-pointer hover:bg-slate-700 transition-colors rounded-md"
          >
            <span className="text-lg">{item.icon}</span>
            <span className="font-medium">{item.name}</span>
          </li>
        ))}
      </ul>
    </aside>
  );
};

export default Sidebar;