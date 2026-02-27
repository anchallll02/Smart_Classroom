import React from "react";
import { FaMedal, FaStar } from "react-icons/fa";

const Leaderboard = () => {
  const students = [
    { name: "Alice Johnson", score: 95, rank: 1 },
    { name: "Bob Smith", score: 90, rank: 2 },
    { name: "Charlie Brown", score: 85, rank: 3 },
    { name: "Diana Prince", score: 82, rank: 4 },
    { name: "Ethan Hunt", score: 80, rank: 5 },
  ];

  // Top 3 highlights
  const top3 = students.slice(0, 3);

  return (
    <div className="p-6 min-h-screen bg-gray-50">
      <h1 className="text-3xl font-bold mb-6 text-gray-800">Leaderboard</h1>

      {/* Leaderboard Table */}
      <div className="overflow-x-auto mb-8">
        <table className="min-w-full bg-white shadow-lg rounded-2xl overflow-hidden">
          <thead className="bg-teal-500 text-white">
            <tr>
              <th className="text-left px-6 py-3">Rank</th>
              <th className="text-left px-6 py-3">Student</th>
              <th className="text-left px-6 py-3">Score</th>
            </tr>
          </thead>
          <tbody>
            {students.map((student, index) => (
              <tr
                key={index}
                className={`border-b transition hover:bg-gray-100 ${
                  student.rank === 1 ? "bg-yellow-100" : ""
                }`}
              >
                <td className="px-6 py-3 font-medium">{student.rank}</td>
                <td className="px-6 py-3">{student.name}</td>
                <td className="px-6 py-3">{student.score}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Top 3 Highlight Cards */}
      <h2 className="text-2xl font-semibold mb-4 text-gray-700">Top Performers</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {top3.map((student) => {
          let gradient = "from-yellow-400 to-yellow-500";
          if (student.rank === 2) gradient = "from-gray-400 to-gray-500";
          if (student.rank === 3) gradient = "from-orange-400 to-orange-500";

          return (
            <div
              key={student.rank}
              className={`p-6 rounded-2xl shadow-lg text-center text-white bg-gradient-to-r ${gradient} hover:shadow-2xl transition transform hover:-translate-y-1`}
            >
              <div className="flex justify-center mb-2">
                <FaMedal className="text-3xl" />
              </div>
              <h3 className="text-2xl font-bold">#{student.rank}</h3>
              <p className="text-xl mt-2">{student.name}</p>
              <p className="mt-1 text-lg font-semibold">{student.score} pts</p>
              <div className="mt-2 flex justify-center gap-1">
                {[...Array(student.rank === 1 ? 3 : student.rank === 2 ? 2 : 1)].map((_, i) => (
                  <FaStar key={i} className="text-yellow-300" />
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* Optional AI Insights */}
      <div className="mt-8 p-4 bg-blue-50 rounded-2xl shadow flex items-center gap-2 text-blue-700">
        <FaMedal /> Encourage students to maintain top performance and reward consistency!
      </div>
    </div>
  );
};

export default Leaderboard;