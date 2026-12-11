import Card from "../../components/common/Card";

const EmployeeDashboard = () => {
  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">
        Employee Dashboard
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <Card>
          <h3 className="text-gray-500">Total Users</h3>
          <p className="text-3xl font-bold mt-2">120</p>
        </Card>

        <Card>
          <h3 className="text-gray-500">Total Employees</h3>
          <p className="text-3xl font-bold mt-2">35</p>
        </Card>

        <Card>
          <h3 className="text-gray-500">Active Projects</h3>
          <p className="text-3xl font-bold mt-2">12</p>
        </Card>
      </div>
    </div>
  );
}

export default EmployeeDashboard;