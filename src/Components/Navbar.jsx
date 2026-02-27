import React, { useState } from "react";
import { FaBell, FaEnvelope, FaBars, FaTimes } from "react-icons/fa";

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <nav className="bg-slate-900 text-white px-6 py-3 shadow-lg fixed w-full z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center">

        {/* Left Side */}
        <div className="text-2xl font-bold tracking-wide">
          Smart Classroom Hub
        </div>

        {/* Desktop Right */}
        <div className="hidden md:flex items-center gap-6">
          <span className="cursor-pointer px-3 py-1 rounded-md hover:bg-gradient-to-r hover:from-teal-500 hover:to-cyan-500 transition-colors">
            Student
          </span>

          {/* Notification with pulse */}
          <div className="relative cursor-pointer">
            <FaBell className="text-xl hover:text-teal-400 transition-colors" />
            <span className="absolute -top-1 -right-2 bg-red-500 text-xs rounded-full px-1.5 animate-pulse">
              3
            </span>
          </div>

          <div className="cursor-pointer hover:text-teal-400 transition-colors">
            <FaEnvelope className="text-xl" />
          </div>

          {/* Profile Avatar + Dropdown */}
          <div className="ml-4 relative group">
            <img
              src="https://i.pravatar.cc/40"
              alt="Profile"
              className="w-10 h-10 rounded-full cursor-pointer border-2 border-white"
            />
            <div className="absolute right-0 mt-2 w-44 bg-white text-slate-900 rounded-md shadow-lg opacity-0 group-hover:opacity-100 transition-all invisible group-hover:visible">
              <ul className="py-2">
                <li className="px-4 py-2 hover:bg-slate-200 cursor-pointer">Profile</li>
                <li className="px-4 py-2 hover:bg-slate-200 cursor-pointer">Settings</li>
                <li className="px-4 py-2 hover:bg-slate-200 cursor-pointer">Logout</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden flex items-center">
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="text-white text-2xl focus:outline-none"
          >
            {isMobileMenuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </div>

      {/* Mobile Menu (slide-in) */}
      <div
        className={`md:hidden bg-slate-800 w-full absolute left-0 transition-transform duration-300 ease-in-out ${
          isMobileMenuOpen ? "top-16 translate-y-0" : "-translate-y-full top-16"
        }`}
      >
        <div className="flex flex-col gap-4 px-6 py-4">
          <span className="cursor-pointer px-3 py-2 rounded-md hover:bg-gradient-to-r hover:from-teal-500 hover:to-cyan-500 transition-colors">
            Student
          </span>

          <div className="flex items-center gap-4">
            <div className="relative cursor-pointer">
              <FaBell className="text-xl hover:text-teal-400 transition-colors" />
              <span className="absolute -top-1 -right-2 bg-red-500 text-xs rounded-full px-1.5 animate-pulse">
                3
              </span>
            </div>

            <FaEnvelope className="text-xl cursor-pointer hover:text-teal-400 transition-colors" />
          </div>

          <span className="cursor-pointer px-3 py-2 rounded-md hover:bg-gradient-to-r hover:from-teal-500 hover:to-cyan-500 transition-colors">
            Profile
          </span>
          <span className="cursor-pointer px-3 py-2 rounded-md hover:bg-gradient-to-r hover:from-teal-500 hover:to-cyan-500 transition-colors">
            Settings
          </span>
          <span className="cursor-pointer px-3 py-2 rounded-md hover:bg-gradient-to-r hover:from-teal-500 hover:to-cyan-500 transition-colors">
            Logout
          </span>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;