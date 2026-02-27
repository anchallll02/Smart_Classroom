import React from "react";

const Dashboard = () => {
  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-4">Dashboard</h1>

      {/* Example cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-teal-500 text-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold">Total Courses</h2>
          <p className="mt-2 text-2xl font-bold">5</p>
        </div>

        <div className="bg-blue-500 text-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold">Assignments</h2>
          <p className="mt-2 text-2xl font-bold">12</p>
        </div>

        <div className="bg-orange-500 text-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold">Attendance</h2>
          <p className="mt-2 text-2xl font-bold">95%</p>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="mt-8">
        <h2 className="text-2xl font-semibold mb-4">Recent Activity</h2>
        <ul className="space-y-2">
          <li className="p-4 bg-slate-100 rounded-md shadow hover:bg-slate-200 transition">
            Completed Assignment 1
          </li>
          <li className="p-4 bg-slate-100 rounded-md shadow hover:bg-slate-200 transition">
            Joined new course: React Basics
          </li>
          <li className="p-4 bg-slate-100 rounded-md shadow hover:bg-slate-200 transition">
            Attendance marked for today
          </li>
        </ul>
      </div>
    </div>
  );
};

export default Dashboard;