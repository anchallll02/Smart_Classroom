import React, { useMemo } from "react";
import { FaGraduationCap, FaLightbulb, FaStar } from "react-icons/fa";

const MyCourse = () => {
  const courses = [
    { title: "React Basics", progress: 80 },
    { title: "JavaScript Advanced", progress: 65 },
    { title: "HTML & CSS", progress: 100 },
    { title: "Node.js Fundamentals", progress: 50 },
  ];

  // AI Recommendations
  const recommended = useMemo(() => {
    return courses
      .filter(c => c.progress < 100)
      .sort((a, b) => a.progress - b.progress)
      .slice(0, 2);
  }, [courses]);

  // Predict Progress (simple linear growth estimate)
  const progressPrediction = (progress) => {
    const predicted = Math.min(100, progress + Math.floor(Math.random() * 20 + 5));
    return predicted;
  };

  return (
    <div className="p-6 min-h-screen bg-gray-50">
      <h1 className="text-3xl font-bold mb-6 flex items-center gap-3">
        <FaGraduationCap className="text-teal-500" />
        My Courses
      </h1>

      {/* AI Recommendation Card */}
      <div className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white p-6 rounded-2xl shadow-lg mb-8">
        <h2 className="text-xl font-bold flex items-center gap-2">
          <FaLightbulb /> Recommended Courses
        </h2>
        <ul className="mt-3 space-y-2">
          {recommended.map((c, i) => (
            <li key={i} className="flex justify-between items-center bg-white/20 p-3 rounded-lg">
              <span>{c.title}</span>
              <span className="text-sm font-semibold">
                Predicted Completion: {progressPrediction(c.progress)}%
              </span>
            </li>
          ))}
        </ul>
      </div>

      {/* Courses Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {courses.map((course, index) => (
          <div
            key={index}
            className="bg-white shadow-lg rounded-2xl p-6 hover:shadow-2xl transition transform hover:-translate-y-1 duration-300"
          >
            <h2 className="text-xl font-semibold text-gray-800">{course.title}</h2>

            {/* Progress Bar */}
            <div className="w-full bg-gray-200 rounded-full h-4 mt-4 overflow-hidden">
              <div
                className={`h-4 rounded-full transition-all duration-1000 ${
                  course.progress === 100 ? "bg-green-500" : "bg-teal-500"
                }`}
                style={{ width: `${course.progress}%` }}
              ></div>
            </div>

            {/* Progress Text */}
            <p
              className={`mt-2 font-medium ${
                course.progress === 100 ? "text-green-600" : "text-gray-700"
              }`}
            >
              {course.progress}% Complete
            </p>

            {/* Badge */}
            {course.progress === 100 ? (
              <div className="mt-2 flex items-center gap-2 text-green-500 font-semibold">
                <FaStar /> Completed
              </div>
            ) : recommended.includes(course) ? (
              <div className="mt-2 flex items-center gap-2 text-yellow-400 font-semibold">
                <FaLightbulb /> Recommended
              </div>
            ) : null}

            {/* CTA Button */}
            <button
              className="mt-4 w-full py-2 bg-gradient-to-r from-teal-500 to-cyan-600 text-white rounded-lg font-semibold shadow hover:from-teal-600 hover:to-cyan-700 transition"
            >
              View Course
            </button>
          </div>
        ))}
      </div>

      {/* Footer Tip */}
      <p className="mt-6 text-gray-500 text-sm">
        Keep progressing! Recommended courses are based on your current completion levels.
      </p>
    </div>
  );
};

export default MyCourse;