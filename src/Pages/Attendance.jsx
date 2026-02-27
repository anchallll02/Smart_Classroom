import React from "react";

const Attendance = () => {
  const attendanceRecords = [
    { date: "2026-02-20", status: "Present" },
    { date: "2026-02-21", status: "Absent" },
    { date: "2026-02-22", status: "Present" },
    { date: "2026-02-23", status: "Present" },
    { date: "2026-02-24", status: "Present" },
  ];

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6">Attendance</h1>

      <div className="overflow-x-auto">
        <table className="min-w-full bg-white shadow-md rounded-lg overflow-hidden">
          <thead className="bg-teal-500 text-white">
            <tr>
              <th className="text-left px-6 py-3">Date</th>
              <th className="text-left px-6 py-3">Status</th>
            </tr>
          </thead>
          <tbody>
            {attendanceRecords.map((record, index) => (
              <tr
                key={index}
                className="border-b hover:bg-gray-100 transition"
              >
                <td className="px-6 py-3">{record.date}</td>
                <td
                  className={`px-6 py-3 font-medium ${
                    record.status === "Present"
                      ? "text-green-600"
                      : "text-red-600"
                  }`}
                >
                  {record.status}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Attendance;