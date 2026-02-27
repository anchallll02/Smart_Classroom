import React, { useState, useEffect } from "react";
import { FaBook, FaClipboard, FaCalendarCheck, FaCheckCircle } from "react-icons/fa";

const Dashboard = () => {
  // Simulated dynamic stats (could later fetch from API)
  const [stats, setStats] = useState([
    { title: "Total Courses", value: 5, icon: <FaBook />, color: "bg-teal-500", progress: 0, max: 5 },
    { title: "Assignments", value: 12, icon: <FaClipboard />, color: "bg-blue-500", progress: 0, max: 12 },
    { title: "Attendance", value: "95%", icon: <FaCalendarCheck />, color: "bg-orange-500", progress: 0, max: 100 },
  ]);

  // Recent activity (dynamic)
  const [activities, setActivities] = useState([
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
            current += stat.max * 0.05; // animate 5% at a time
            if (current > stat.value) current = stat.value;
          }
          return { ...stat, progress: current };
        })
      );
    }, 50);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6 text-slate-800 dark:text-white">Dashboard</h1>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((stat, index) => (
          <div
            key={index}
            className={`${stat.color} text-white p-6 rounded-lg shadow-md flex flex-col justify-between hover:scale-105 transform transition`}
          >
            <div className="flex items-center gap-4">
              <div className="text-4xl">{stat.icon}</div>
              <div>
                <h2 className="text-xl font-semibold">{stat.title}</h2>
                <p className="text-2xl font-bold mt-1">{typeof stat.value === "number" ? Math.round(stat.progress) : stat.value}</p>
              </div>
            </div>

            {/* Animated Progress Bar */}
            {typeof stat.value === "number" && (
              <div className="w-full bg-white/30 h-3 rounded-full mt-4">
                <div
                  className="bg-white h-3 rounded-full transition-all duration-500"
                  style={{ width: `${(stat.progress / stat.max) * 100}%` }}
                ></div>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Recent Activity */}
      <div className="mt-10">
        <h2 className="text-2xl font-semibold mb-4 text-slate-800 dark:text-white">Recent Activity</h2>
        <ul className="space-y-4">
          {activities.map((activity, index) => (
            <li
              key={index}
              className="bg-white dark:bg-slate-800 p-4 rounded-lg shadow flex items-center gap-4 hover:shadow-lg transition"
            >
              <div className="text-2xl">{activity.icon}</div>
              <div>
                <p className="font-medium text-slate-800 dark:text-white">{activity.title}</p>
                <p className="text-sm text-gray-500 dark:text-gray-400">{activity.date}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default Dashboard;