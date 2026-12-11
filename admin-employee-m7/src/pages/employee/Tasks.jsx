const Tasks = () => {
  const tasks = [
    {
      id: 1,
      title: "Create Login Page",
      description: "Develop a responsive login page using React.",
      priority: "High",
      deadline: "12 Dec 2026",
      status: "Completed",
    },
    {
      id: 2,
      title: "Build Dashboard UI",
      description: "Create dashboard cards and navigation.",
      priority: "High",
      deadline: "13 Dec 2026",
      status: "In Progress",
    },
    {
      id: 3,
      title: "Create Profile Page",
      description: "Design employee profile information page.",
      priority: "Medium",
      deadline: "14 Dec 2026",
      status: "Pending",
    },
    {
      id: 4,
      title: "API Integration",
      description: "Connect frontend pages with backend APIs.",
      priority: "High",
      deadline: "16 Dec 2026",
      status: "Pending",
    },
  ];

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">My Tasks</h1>

      <div className="bg-white shadow rounded-xl overflow-x-auto">
        <table className="w-full text-left">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-4">Task</th>
              <th className="p-4">Description</th>
              <th className="p-4">Priority</th>
              <th className="p-4">Deadline</th>
              <th className="p-4">Status</th>
            </tr>
          </thead>

          <tbody>
            {tasks.map((task) => (
              <tr key={task.id} className="border-t">
                <td className="p-4 font-medium">{task.title}</td>
                <td className="p-4">{task.description}</td>
                <td className="p-4">{task.priority}</td>
                <td className="p-4">{task.deadline}</td>
                <td className="p-4">{task.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Tasks;