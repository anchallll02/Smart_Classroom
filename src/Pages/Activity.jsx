import React from "react";

const Activity = () => {
  // Sample activity data
  const activities = [
    { title: "Completed Assignment 1", date: "2026-02-25", type: "Assignment" },
    { title: "Joined new course: React Basics", date: "2026-02-24", type: "Course" },
    { title: "Attendance marked for today", date: "2026-02-23", type: "Attendance" },
    { title: "Leaderboard updated", date: "2026-02-22", type: "Leaderboard" },
  ];

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6">Activity</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {activities.map((activity, index) => (
          <div
            key={index}
            className="bg-white shadow-md rounded-lg p-4 hover:shadow-lg transition"
          >
            <h2 className="text-xl font-semibold">{activity.title}</h2>
            <p className="text-sm text-gray-500 mt-1">{activity.date}</p>
            <span className="inline-block mt-2 px-2 py-1 bg-teal-500 text-white rounded-full text-xs">
              {activity.type}
            </span>
          </div>
        ))}
      </div>

      {/* Optional: Recent Activity Timeline */}
      <div className="mt-8">
        <h2 className="text-2xl font-semibold mb-4">Recent Timeline</h2>
        <ul className="relative border-l border-gray-300 ml-4">
          {activities.map((activity, index) => (
            <li key={index} className="mb-6 ml-6">
              <span className="absolute -left-3 w-6 h-6 bg-teal-500 rounded-full ring-8 ring-slate-900"></span>
              <h3 className="text-lg font-semibold">{activity.title}</h3>
              <time className="block mb-2 text-gray-500 text-sm">{activity.date}</time>
              <p className="text-gray-700">Type: {activity.type}</p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default Activity;