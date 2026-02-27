import React, { useMemo } from "react";
import { FaChartLine, FaExclamationTriangle } from "react-icons/fa";

const Attendance = () => {
  const attendanceRecords = [
    { date: "2026-02-20", status: "Present" },
    { date: "2026-02-21", status: "Absent" },
    { date: "2026-02-22", status: "Present" },
    { date: "2026-02-23", status: "Present" },
    { date: "2026-02-24", status: "Present" },
    { date: "2026-02-25", status: "Absent" },
    { date: "2026-02-26", status: "Present" },
  ];

  // Analytics
  const total = attendanceRecords.length;
  const presentCount = attendanceRecords.filter(r => r.status === "Present").length;
  const absentCount = total - presentCount;
  const attendancePercent = Math.round((presentCount / total) * 100);

  const longestStreak = useMemo(() => {
    let streak = 0, maxStreak = 0;
    attendanceRecords.forEach(r => {
      if (r.status === "Present") streak += 1;
      else streak = 0;
      if (streak > maxStreak) maxStreak = streak;
    });
    return maxStreak;
  }, [attendanceRecords]);

  const attendanceAlert =
    attendancePercent >= 90
      ? "Excellent! Keep up the perfect attendance 🎉"
      : attendancePercent >= 75
      ? "Good, maintain consistency ✅"
      : "⚠️ Warning: Attendance is low!";

  return (
    <div className="p-6 min-h-screen bg-gray-50">
      <h1 className="text-3xl font-bold mb-6">Attendance Dashboard</h1>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white shadow-lg rounded-xl p-6 hover:shadow-2xl transition">
          <div className="flex items-center justify-between mb-2">
            <div className="text-gray-500 font-medium">Attendance %</div>
            <FaChartLine className="text-teal-500 text-xl" />
          </div>
          <div className="text-2xl font-bold text-gray-800">{attendancePercent}%</div>
          <div className="w-full bg-gray-200 h-2 rounded-full mt-3">
            <div
              className="bg-teal-500 h-2 rounded-full transition-all duration-700"
              style={{ width: `${attendancePercent}%` }}
            ></div>
          </div>
          <p className="mt-2 text-sm text-gray-500">{attendanceAlert}</p>
        </div>

        <div className="bg-white shadow-lg rounded-xl p-6 hover:shadow-2xl transition">
          <div className="text-gray-500 font-medium mb-2">Present Days</div>
          <div className="text-2xl font-bold text-green-600">{presentCount}</div>
          <div className="w-full bg-gray-200 h-2 rounded-full mt-3">
            <div
              className="bg-green-600 h-2 rounded-full transition-all duration-700"
              style={{ width: `${(presentCount/total)*100}%` }}
            ></div>
          </div>
        </div>

        <div className="bg-white shadow-lg rounded-xl p-6 hover:shadow-2xl transition">
          <div className="text-gray-500 font-medium mb-2">Longest Streak</div>
          <div className="text-2xl font-bold text-indigo-600">{longestStreak} Days</div>
          <div className="w-full bg-gray-200 h-2 rounded-full mt-3">
            <div
              className="bg-indigo-600 h-2 rounded-full transition-all duration-700"
              style={{ width: `${(longestStreak/total)*100}%` }}
            ></div>
          </div>
        </div>
      </div>

      {/* Attendance Table */}
      <div className="overflow-x-auto bg-white rounded-xl shadow-lg">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-100">
            <tr>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-600">Date</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-600">Status</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {attendanceRecords.map((record, index) => (
              <tr key={index} className="hover:bg-gray-50 transition">
                <td className="px-6 py-4 text-gray-700">{record.date}</td>
                <td
                  className={`px-6 py-4 font-semibold ${
                    record.status === "Present" ? "text-green-600" : "text-red-600"
                  }`}
                >
                  {record.status}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Optional Low Attendance Warning */}
      {attendancePercent < 75 && (
        <div className="mt-6 flex items-center gap-2 bg-yellow-100 text-yellow-800 p-4 rounded-xl shadow">
          <FaExclamationTriangle /> Your attendance is below 75%. Attend more classes to improve performance.
        </div>
      )}
    </div>
  );
};

export default Attendance;