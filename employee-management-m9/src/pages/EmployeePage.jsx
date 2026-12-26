import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";

import {getEmployees,createEmployee,replaceEmployee,deleteEmployee,} from "../services/employeeService";

import EmployeeForm from "../components/employees/EmployeeForm";
import EmployeeTable from "../components/employees/EmployeeTable";
import EmployeeFilters from "../components/employees/EmployeeFilters";
import EmployeePagination from "../components/employees/EmployeePagination";
import Button from "../components/common/Button";
import Loader from "../components/common/Loader";

const LIMIT = 5;

const EmployeePage = () => {
    const [employees, setEmployees] = useState([]);

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");

    const [editingEmployee, setEditingEmployee] = useState(null);
    const [showForm, setShowForm] = useState(false);

    const [searchParams, setSearchParams] = useSearchParams();

    const [search, setSearch] = useState(
        searchParams.get("search") || ""
    );

    const [department, setDepartment] = useState(
        searchParams.get("department") || ""
    );

    const [status, setStatus] = useState(
        searchParams.get("status") || ""
    );

    const [sortOrder, setSortOrder] = useState(
        searchParams.get("sortOrder") || "asc"
    );

    const [page, setPage] = useState(
        Number(searchParams.get("page")) || 1
    );


    useEffect(() => {
        const params = {};

        if (search.trim()) params.search = search;
        if (department) params.department = department;
        if (status) params.status = status;
        if (sortOrder !== "asc") params.sortOrder = sortOrder;
        if (page !== 1) params.page = String(page);

        setSearchParams(params);
    }, [search, department, status, sortOrder, page, setSearchParams]);



    const [debouncedSearch, setDebouncedSearch] = useState("");


    const [total, setTotal] = useState(0);

    useEffect(() => {
        const timer = setTimeout(() => {
            setDebouncedSearch(search);
        }, 500);

        return () => clearTimeout(timer);
    }, [search]);

    useEffect(() => {
        setPage(1);
    }, [debouncedSearch, department, status, sortOrder]);

    const fetchEmployees = async () => {
        try {
            setLoading(true);
            setError("");

            const params = {
                _page: page,
                _limit: LIMIT,
                _sort: "name",
                _order: sortOrder,
            };

            if (debouncedSearch.trim()) {
                params.name_like = debouncedSearch.trim();
            }

            if (department) {
                params.department = department;
            }

            if (status) {
                params.status = status;
            }

            const result = await getEmployees(params);

            setEmployees(result.employees);
            setTotal(result.total);
        } catch (error) {
            setError(
                error.response?.data?.message ||
                error.message ||
                "Failed to fetch employees."
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchEmployees();
    }, [page, debouncedSearch, department, status, sortOrder]);

    // Add or update
    const handleSave = async (formData) => {
        try {
            setSaving(true);
            setError("");

            if (editingEmployee) {
                await replaceEmployee(editingEmployee.id, formData);
            } else {
                await createEmployee(formData);
            }

            setEditingEmployee(null);
            setShowForm(false);

            await fetchEmployees();
        } catch (error) {
            setError(
                error.response?.data?.message ||
                error.message ||
                "Failed to save employee."
            );
        } finally {
            setSaving(false);
        }
    };

    const handleDelete = async (id) => {
        const confirmed = window.confirm(
            "Are you sure you want to delete this employee?"
        );

        if (!confirmed) return;

        try {
            setError("");

            await deleteEmployee(id);

            await fetchEmployees();
        } catch (error) {
            setError(
                error.response?.data?.message ||
                error.message ||
                "Failed to delete employee."
            );
        }
    };

    const handleEdit = (employee) => {
        setEditingEmployee(employee);
        setShowForm(true);
    };

    const handleAdd = () => {
        setEditingEmployee(null);
        setShowForm(true);
    };

    const handleCancel = () => {
        setEditingEmployee(null);
        setShowForm(false);
    };

    return (
        <div className="min-h-screen bg-gray-100 px-4 py-8">

            <div className="max-w-7xl mx-auto space-y-6">

                <div className="flex flex-wrap justify-between items-center gap-4">

                    <div>
                        <h1 className="text-3xl font-bold text-gray-800">
                            Employee Management
                        </h1>

                        <p className="text-gray-500 mt-1">
                            Manage your employees and records.
                        </p>
                    </div>

                    <Button onClick={handleAdd}>
                        + Add Employee
                    </Button>

                </div>

                {error && (
                    <div className="bg-red-100 border border-red-300 text-red-700 p-4 rounded-lg">
                        {error}
                    </div>
                )}

                {showForm && (
                    <EmployeeForm
                        editingEmployee={editingEmployee}
                        onSave={handleSave}
                        onCancel={handleCancel}
                        saving={saving}
                    />
                )}

                <EmployeeFilters
                    search={search}
                    setSearch={setSearch}
                    department={department}
                    setDepartment={setDepartment}
                    status={status}
                    setStatus={setStatus}
                    sortOrder={sortOrder}
                    setSortOrder={setSortOrder}
                />

                {loading ? (
                    <Loader />
                ) : (
                    <>
                        <EmployeeTable
                            employees={employees}
                            onEdit={handleEdit}
                            onDelete={handleDelete}
                        />

                        <EmployeePagination
                            page={page}
                            setPage={setPage}
                            total={total}
                            limit={LIMIT}
                        />
                    </>
                )}

            </div>
        </div>
    );
};

export default EmployeePage;