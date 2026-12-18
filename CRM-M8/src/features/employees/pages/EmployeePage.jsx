
import EmployeeForm from "../components/EmployeeForm";
import EmployeeList from "../components/EmployeeList";
import EmployeeFilters from "../components/EmployeeFilters";
import EmployeeStats from "../components/EmployeeStats";

import useEmployeeManagement from "../hooks/useEmployeeManagement";

const EmployeePage = () => {
    const {
        editingEmployee,
        setEditingEmployee,

        search,
        setSearch,

        department,
        setDepartment,

        status,
        setStatus,

        filteredEmployees,

        handleSave,
        handleDelete,
    } = useEmployeeManagement();

    return (
        <div className="min-h-screen bg-gray-50 p-5 md:p-8">
            <div className="mx-auto max-w-7xl space-y-6">

                <div>
                    <h1 className="text-2xl font-bold text-gray-800">
                        Employee Management
                    </h1>

                    <p className="mt-1 text-gray-500">
                        Manage your employees in one place.
                    </p>
                </div>

                <EmployeeStats />

                <EmployeeForm
                    employee={editingEmployee}
                    onSave={handleSave}
                    onCancel={() => setEditingEmployee(null)}
                />

                <EmployeeFilters
                    search={search}
                    setSearch={setSearch}
                    department={department}
                    setDepartment={setDepartment}
                    status={status}
                    setStatus={setStatus}
                />

                <div>
                    <h2 className="mb-4 text-lg font-semibold text-gray-800">
                        Employees ({filteredEmployees.length})
                    </h2>

                    <EmployeeList
                        employees={filteredEmployees}
                        onEdit={setEditingEmployee}
                        onDelete={handleDelete}
                    />
                </div>

            </div>
        </div>
    );
};

export default EmployeePage;
