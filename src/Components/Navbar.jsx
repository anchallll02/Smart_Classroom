import React, { useState } from "react";
import { FaBell, FaEnvelope, FaSun, FaMoon } from "react-icons/fa";

const Navbar = ({ toggleDarkMode, darkMode }) => {
  const [showNotifications, setShowNotifications] = useState(false);
  const [showMessages, setShowMessages] = useState(false);

  return (
    <nav className="bg-slate-900 text-white px-6 py-3 shadow-lg fixed w-full z-50 flex justify-between items-center">
      <div className="text-2xl font-bold tracking-wide">Smart Classroom Hub</div>

      <div className="flex items-center gap-6">
        {/* Notifications */}
        <div className="relative">
          <FaBell
            className="text-xl cursor-pointer hover:text-teal-400 transition"
            onClick={() => setShowNotifications(!showNotifications)}
          />
          <span className="absolute -top-1 -right-2 bg-red-500 text-xs rounded-full px-1.5 animate-pulse">3</span>
          {showNotifications && (
            <div className="absolute right-0 mt-2 w-60 bg-white text-slate-900 rounded-md shadow-lg">
              <ul>
                <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer">Assignment 1 Due</li>
                <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer">Attendance marked</li>
                <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer">New Course added</li>
              </ul>
            </div>
          )}
        </div>

        {/* Messages */}
        <div className="relative">
          <FaEnvelope
            className="text-xl cursor-pointer hover:text-teal-400 transition"
            onClick={() => setShowMessages(!showMessages)}
          />
          {showMessages && (
            <div className="absolute right-0 mt-2 w-60 bg-white text-slate-900 rounded-md shadow-lg">
              <ul>
                <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer">Message from Teacher A</li>
                <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer">Message from Teacher B</li>
              </ul>
            </div>
          )}
        </div>

        {/* Dark Mode Toggle */}
        <button
          onClick={toggleDarkMode}
          className="text-xl cursor-pointer hover:text-teal-400 transition"
        >
          {darkMode ? <FaSun /> : <FaMoon />}
        </button>
      </div>
    </nav>
  );
};

export default Navbar;