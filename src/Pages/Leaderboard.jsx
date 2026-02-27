import React from "react";

const Leaderboard = () => {
  // Sample leaderboard data
  const students = [
    { name: "Alice Johnson", score: 95, rank: 1 },
    { name: "Bob Smith", score: 90, rank: 2 },
    { name: "Charlie Brown", score: 85, rank: 3 },
    { name: "Diana Prince", score: 82, rank: 4 },
    { name: "Ethan Hunt", score: 80, rank: 5 },
  ];

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6">Leaderboard</h1>

      <div className="overflow-x-auto">
        <table className="min-w-full bg-white shadow-md rounded-lg overflow-hidden">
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
                className={`border-b hover:bg-gray-100 transition ${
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

      {/* Optional: Highlight Top 3 */}
      <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
        {students.slice(0, 3).map((student) => (
          <div
            key={student.rank}
            className="p-6 rounded-lg shadow-md text-center bg-gradient-to-r from-teal-400 to-cyan-500 text-white"
          >
            <h2 className="text-2xl font-bold">#{student.rank}</h2>
            <p className="text-xl mt-2">{student.name}</p>
            <p className="mt-1 text-lg font-semibold">{student.score} pts</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Leaderboard;