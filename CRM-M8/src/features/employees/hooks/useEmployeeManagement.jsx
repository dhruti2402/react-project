
import { useMemo, useState, useEffect } from "react";
import { useEmployees } from "../context/EmployeeContext";

const useEmployeeManagement = () => {
    const { employees, dispatch } = useEmployees();

    const [editingEmployee, setEditingEmployee] = useState(null);

  
    const [search, setSearch] = useState(
        () => localStorage.getItem("employeeSearch") || ""
    );

    const [department, setDepartment] = useState(
        () => localStorage.getItem("employeeDepartment") || "All"
    );

    const [status, setStatus] = useState(
        () => localStorage.getItem("employeeStatus") || "All"
    );

   
    const handleSave = (formData) => {
        if (editingEmployee) {
            dispatch({
                type: "EDIT_EMPLOYEE",
                payload: {
                    ...editingEmployee,
                    ...formData,
                },
            });

            setEditingEmployee(null);
        } else {
            dispatch({
                type: "ADD_EMPLOYEE",
                payload: {
                    id: Date.now(),
                    ...formData,
                },
            });
        }
    };

    const handleDelete = (id) => {
        dispatch({
            type: "DELETE_EMPLOYEE",
            payload: id,
        });

        if (editingEmployee?.id === id) {
            setEditingEmployee(null);
        }
    };

    const filteredEmployees = useMemo(() => {
        return employees.filter((employee) => {
            const matchesSearch =
                employee.name.toLowerCase().includes(search.toLowerCase()) ||
                employee.email.toLowerCase().includes(search.toLowerCase());

            const matchesDepartment =
                department === "All" ||
                employee.department === department;

            const matchesStatus =
                status === "All" || employee.status === status;

            return (
                matchesSearch &&
                matchesDepartment &&
                matchesStatus
            );
        });
    }, [employees, search, department, status]);

    useEffect(() => {
        localStorage.setItem("employeeSearch", search);
    }, [search]);

    useEffect(() => {
        localStorage.setItem("employeeDepartment", department);
    }, [department]);

    useEffect(() => {
        localStorage.setItem("employeeStatus", status);
    }, [status]);

    return {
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
    };
};

export default useEmployeeManagement;
