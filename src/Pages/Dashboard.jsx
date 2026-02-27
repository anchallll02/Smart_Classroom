import React, { useState, useEffect } from "react";
import { FaBook, FaClipboard, FaCalendarCheck, FaCheckCircle, FaChartLine, FaBrain } from "react-icons/fa";

const Dashboard = () => {
  // Dynamic stats
  const [stats, setStats] = useState([
    { title: "Total Courses", value: 5, icon: <FaBook />, color: "bg-gradient-to-r from-teal-400 to-teal-600", progress: 0, max: 5 },
    { title: "Assignments", value: 12, icon: <FaClipboard />, color: "bg-gradient-to-r from-blue-400 to-blue-600", progress: 0, max: 12 },
    { title: "Attendance", value: 95, icon: <FaCalendarCheck />, color: "bg-gradient-to-r from-orange-400 to-orange-600", progress: 0, max: 100 },
  ]);

  // Recent activity
  const [activities] = useState([
    { title: "Completed Assignment 1", date: "2026-02-25", icon: <FaCheckCircle className="text-green-500" /> },
    { title: "Joined new course: React Basics", date: "2026-02-24", icon: <FaBook className="text-teal-500" /> },
    { title: "Attendance marked for today", date: "2026-02-23", icon: <FaCalendarCheck className="text-orange-500" /> },
  ]);

  // Animate progress bars
  useEffect(() => {
    const interval = setInterval(() => {
      setStats(prev =>
        prev.map(stat => {
          let current = stat.progress;
          if (current < stat.value) {
            current += stat.max * 0.05; // animate 5% each tick
            if (current > stat.value) current = stat.value;
          }
          return { ...stat, progress: current };
        })
      );
    }, 50);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="p-6 min-h-screen bg-gray-50">
      {/* Page Header */}
      <h1 className="text-3xl font-bold mb-6 flex items-center gap-3 text-gray-800">
        <FaBrain className="text-cyan-500" /> Smart Dashboard
      </h1>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((stat, index) => (
          <div
            key={index}
            className={`${stat.color} text-white p-6 rounded-2xl shadow-lg flex flex-col justify-between hover:shadow-2xl transform hover:-translate-y-1 transition`}
          >
            <div className="flex items-center gap-4">
              <div className="text-4xl">{stat.icon}</div>
              <div>
                <h2 className="text-xl font-semibold">{stat.title}</h2>
                <p className="text-2xl font-bold mt-1">
                  {stat.title === "Attendance" ? `${Math.round(stat.progress)}%` : Math.round(stat.progress)}
                </p>
              </div>
            </div>

            {/* Animated Progress Bar */}
            {stat.title !== "Attendance" && (
              <div className="w-full bg-white/30 h-3 rounded-full mt-4 overflow-hidden">
                <div
                  className="bg-white h-3 rounded-full transition-all duration-500"
                  style={{ width: `${(stat.progress / stat.max) * 100}%` }}
                ></div>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* AI Insights Card */}
      <div className="mt-10 p-6 bg-gradient-to-r from-cyan-100 to-blue-100 rounded-2xl shadow-lg flex items-center gap-4">
        <FaChartLine className="text-blue-500 text-3xl" />
        <div>
          <h2 className="font-semibold text-gray-800">AI Insights</h2>
          <p className="text-gray-600 text-sm">
            Based on your recent activity, you are on track! Complete pending assignments to maintain top performance.
          </p>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="mt-10">
        <h2 className="text-2xl font-semibold mb-4 text-gray-800">Recent Activity</h2>
        <ul className="space-y-4">
          {activities.map((activity, index) => (
            <li
              key={index}
              className="bg-white p-4 rounded-2xl shadow flex items-center gap-4 hover:shadow-2xl transition transform hover:-translate-y-1"
            >
              <div className="text-2xl">{activity.icon}</div>
              <div>
                <p className="font-medium text-gray-800">{activity.title}</p>
                <p className="text-sm text-gray-500">{activity.date}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default Dashboard;