import Card from "../components/Card";
import { activities } from "../data/dummyData";

const Activities = () => {
  return (
    <div className="grid md:grid-cols-3 gap-6">
      {activities.map((activity) => (
        <Card key={activity.id}>
          <h3 className="text-lg font-bold">{activity.title}</h3>
          <p className="text-gray-600">{activity.description}</p>
          <p className="text-sm mt-2 text-blue-600">Due: {activity.dueDate}</p>
        </Card>
      ))}
    </div>
  );
};

export default Activities;