
import EmployeeCard from "./EmployeeCard";

const EmployeeList = ({ employees, onEdit, onDelete }) => {

  if (employees.length === 0) {
    return (
      <div className="rounded-xl border bg-white p-8 text-center text-gray-500">
        No employees found.
      </div>
    );
  }

  return (

    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">

      {employees.map((employee) => (
        <EmployeeCard
          key={employee.id}
          employee={employee}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
      
    </div>
  );
}

export default EmployeeList;
