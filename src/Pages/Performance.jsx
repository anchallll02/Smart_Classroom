import { students } from "../data/dummyData";

const Performance = () => {
  return (
    <div className="space-y-4">
      {students.map((student) => (
        <div key={student.id}>
          <p className="font-medium">{student.name}</p>

          <div className="w-full bg-gray-200 rounded-full h-4">
            <div
              className="bg-green-500 h-4 rounded-full transition-all duration-500"
              style={{ width: `${student.performance}%` }}
            ></div>
          </div>

          <p className="text-sm text-gray-500 mt-1">
            {student.performance}%
          </p>
        </div>
      ))}
    </div>
  );
};

export default Performance;