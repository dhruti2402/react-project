
import Button from "../../../components/common/Button";

const EmployeeCard = ({ employee, onEdit, onDelete }) => {
    
  return (
    <div className="rounded-xl border bg-white p-4 shadow-sm">
      <div className="flex items-start justify-between">
        <div>
          <h3 className="font-semibold text-gray-800">
            {employee.name}
          </h3>

          <p className="mt-1 text-sm text-gray-500">
            {employee.email}
          </p>
        </div>

        <span
          className={`rounded-full px-3 py-1 text-xs font-medium ${
            employee.status === "Active"
              ? "bg-green-100 text-green-700"
              : "bg-red-100 text-red-700"
          }`}
        >
          {employee.status}
        </span>
      </div>

      <p className="mt-3 text-sm text-gray-600">
        Department: {employee.department}
      </p>

      <div className="mt-4 flex gap-2">
        <Button
          variant="secondary"
          onClick={() => onEdit(employee)}
        >
          Edit
        </Button>

        <Button
          variant="danger"
          onClick={() => onDelete(employee.id)}
        >
          Delete
        </Button>
      </div>
    </div>
  );
}

export default EmployeeCard;
