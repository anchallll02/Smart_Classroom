import React from "react";

const MyCourse = () => {
  const courses = [
    { title: "React Basics", progress: 80 },
    { title: "JavaScript Advanced", progress: 65 },
    { title: "HTML & CSS", progress: 100 },
    { title: "Node.js Fundamentals", progress: 50 },
  ];

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6">My Courses</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {courses.map((course, index) => (
          <div key={index} className="bg-white shadow-md rounded-lg p-6">
            <h2 className="text-xl font-semibold">{course.title}</h2>
            <div className="w-full bg-gray-200 rounded-full h-4 mt-4">
              <div
                className="bg-teal-500 h-4 rounded-full"
                style={{ width: `${course.progress}%` }}
              ></div>
            </div>
            <p className="mt-2 text-gray-700 font-medium">{course.progress}% Complete</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MyCourse;