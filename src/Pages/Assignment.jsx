import React, { useState, useMemo } from "react";
import AITutor from "../components/AITutor";
import { FaBrain, FaTasks, FaExclamationCircle } from "react-icons/fa";

const Assignment = () => {
  const [assignments] = useState([
    { id: 1, title: "React Components", due: "2026-03-01", status: "Pending" },
    { id: 2, title: "JavaScript Functions", due: "2026-03-04", status: "Completed" },
    { id: 3, title: "CSS Grid Layout", due: "2026-02-29", status: "Pending" },
    { id: 4, title: "Node.js API", due: "2026-03-07", status: "Pending" }
  ]);

  const today = new Date();

  const completed = assignments.filter(a => a.status === "Completed").length;
  const pending = assignments.length - completed;
  const progress = Math.round((completed / assignments.length) * 100);

  const urgentCount = assignments.filter(a => {
    const diff = (new Date(a.due) - today) / (1000 * 60 * 60 * 24);
    return diff <= 2 && a.status === "Pending";
  }).length;

  const stressIndex = Math.min(100, urgentCount * 20 + pending * 10);

  const behaviorScore = useMemo(() => {
    return Math.max(0, 100 - pending * 10 - urgentCount * 15);
  }, [pending, urgentCount]);

  const growthScore = Math.round(
    (progress + behaviorScore + (100 - stressIndex)) / 3
  );

  return (
    <div className="p-6 relative min-h-screen bg-gray-50">

      {/* Page Header */}
      <h1 className="text-3xl font-bold flex items-center gap-3 mb-6">
        <FaBrain className="text-cyan-500" /> AI Cognitive Engine
      </h1>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white shadow-lg rounded-2xl p-5 hover:shadow-2xl transition transform hover:-translate-y-1">
          <p className="text-gray-500 font-medium flex items-center gap-2"><FaTasks /> Progress</p>
          <p className="text-2xl font-bold text-gray-800">{progress}%</p>
          <div className="w-full bg-gray-200 h-2 rounded-full mt-2">
            <div className="bg-teal-500 h-2 rounded-full transition-all duration-700" style={{ width: `${progress}%` }}></div>
          </div>
        </div>

        <div className="bg-white shadow-lg rounded-2xl p-5 hover:shadow-2xl transition transform hover:-translate-y-1">
          <p className="text-gray-500 font-medium">Behavior Score</p>
          <p className="text-2xl font-bold text-indigo-600">{behaviorScore}</p>
        </div>

        <div className="bg-white shadow-lg rounded-2xl p-5 hover:shadow-2xl transition transform hover:-translate-y-1">
          <p className="text-gray-500 font-medium">Stress Index</p>
          <p className="text-2xl font-bold text-red-600">{stressIndex}/100</p>
        </div>

        <div className="bg-white shadow-lg rounded-2xl p-5 hover:shadow-2xl transition transform hover:-translate-y-1">
          <p className="text-gray-500 font-medium">Growth Score</p>
          <p className="text-2xl font-bold text-green-600">{growthScore}/100</p>
        </div>
      </div>

      {/* Assignment Cards */}
      <div className="grid md:grid-cols-2 gap-6">
        {assignments.map(item => {
          const daysLeft = Math.ceil((new Date(item.due) - today) / (1000 * 60 * 60 * 24));
          return (
            <div key={item.id} className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-2xl transition transform hover:-translate-y-1">
              <div className="flex justify-between items-center mb-2">
                <h2 className="text-lg font-semibold">{item.title}</h2>
                {daysLeft <= 1 && <FaExclamationCircle className="text-red-600" />}
              </div>
              <p className="text-gray-500">Due: {item.due}</p>
              <p className={`mt-2 font-medium ${
                daysLeft <= 1 ? "text-red-600" :
                daysLeft <= 3 ? "text-yellow-600" :
                "text-green-600"
              }`}>
                ⏳ {daysLeft} days left
              </p>
              <p className="mt-1 font-medium">Status: {item.status}</p>
            </div>
          );
        })}
      </div>

      {/* AI Tutor */}
      <AITutor
        progress={progress}
        stressIndex={stressIndex}
        pendingCount={pending}
      />
      
    </div>
  );
};

export default Assignment;