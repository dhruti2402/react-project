import Button from "../common/Button";
import { FiEdit2, FiTrash2 } from "react-icons/fi";

const EmployeeTable = ({ employees, onEdit, onDelete, }) => {

    if (employees.length === 0) {
        return (
            <div className="bg-white rounded-xl shadow p-10 text-center">
                <p className="text-gray-500">
                    No employees found.
                </p>
            </div>
        );
    }

    return (
        <div className="bg-white rounded-xl shadow overflow-x-auto">

            <table className="w-full text-left min-w-[850px]">

                <thead className="bg-gray-100 text-gray-600">
                    <tr>
                        <th className="p-4">Name</th>
                        <th className="p-4">Email</th>
                        <th className="p-4">Department</th>
                        <th className="p-4">Position</th>
                        <th className="p-4">Salary</th>
                        <th className="p-4">Status</th>
                        <th className="p-4">Actions</th>
                    </tr>
                </thead>

                <tbody>
                    {employees.map((employee) => (
                        <tr
                            key={employee.id}
                            className="border-t hover:bg-gray-50"
                        >
                            <td className="p-4 font-medium">
                                {employee.name}
                            </td>

                            <td className="p-4">{employee.email}</td>

                            <td className="p-4">
                                {employee.department}
                            </td>

                            <td className="p-4">{employee.position}</td>

                            <td className="p-4">
                                ₹{Number(employee.salary).toLocaleString("en-IN")}
                            </td>

                            <td className="p-4">
                                <span
                                    className={`px-3 py-1 rounded-full text-xs ${employee.status === "Active"
                                            ? "bg-green-100 text-green-700"
                                            : "bg-red-100 text-red-700"
                                        }`}
                                >
                                    {employee.status}
                                </span>
                            </td>

                            <td className="px-6 py-4">
                                <div className="flex items-center gap-3">

                                    <button
                                        onClick={() => onEdit(employee)}
                                        className="text-blue-600 hover:text-blue-800 transition"
                                        title="Edit Employee"
                                    >
                                        <FiEdit2 size={18} />
                                    </button>

                                    <button
                                        onClick={() => onDelete(employee.id)}
                                        className="text-red-600 hover:text-red-800 transition"
                                        title="Delete Employee"
                                    >
                                        <FiTrash2 size={18} />
                                    </button>

                                </div>
                            </td>
                        </tr>
                    ))}
                </tbody>

            </table>
        </div>
    );
};

export default EmployeeTable;