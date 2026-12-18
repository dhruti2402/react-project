
import { useEmployees } from "../context/EmployeeContext";

const EmployeeStats = () => {
    
  const { employees } = useEmployees();

  const total = employees.length;

  const active = employees.filter(
    (employee) => employee.status === "Active"
  ).length;

  const inactive = employees.filter(
    (employee) => employee.status === "Inactive"
  ).length;

  const stats = [
    { label: "Total Employees", value: total },
    { label: "Active Employees", value: active },
    { label: "Inactive Employees", value: inactive },
  ];

  return (
    <div className="grid gap-4 sm:grid-cols-3">
      {stats.map((stat) => (
        <div
          key={stat.label}
          className="rounded-xl border bg-white p-5 shadow-sm"
        >
          <p className="text-sm text-gray-500">{stat.label}</p>
          <h2 className="mt-2 text-2xl font-bold text-gray-800">
            {stat.value}
          </h2>
        </div>
      ))}
    </div>
  );
}

export default EmployeeStats;
