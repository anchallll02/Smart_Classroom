import React from "react";

const Assignment = () => {
  const assignments = [
    { title: "React Components", due: "2026-03-05", status: "Pending" },
    { title: "JavaScript Functions", due: "2026-03-02", status: "Completed" },
    { title: "CSS Grid Layout", due: "2026-03-01", status: "Pending" },
    { title: "Node.js API", due: "2026-03-07", status: "Pending" },
  ];

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6">Assignments</h1>

      <div className="overflow-x-auto">
        <table className="min-w-full bg-white shadow-md rounded-lg overflow-hidden">
          <thead className="bg-teal-500 text-white">
            <tr>
              <th className="text-left px-6 py-3">Title</th>
              <th className="text-left px-6 py-3">Due Date</th>
              <th className="text-left px-6 py-3">Status</th>
            </tr>
          </thead>
          <tbody>
            {assignments.map((assignment, index) => (
              <tr
                key={index}
                className="border-b hover:bg-gray-100 transition"
              >
                <td className="px-6 py-3">{assignment.title}</td>
                <td className="px-6 py-3">{assignment.due}</td>
                <td
                  className={`px-6 py-3 font-medium ${
                    assignment.status === "Completed"
                      ? "text-green-600"
                      : "text-red-600"
                  }`}
                >
                  {assignment.status}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Assignment;