import { useEffect, useState } from "react";
import Button from "../common/Button";

const initialForm = {
  name: "",
  email: "",
  department: "",
  position: "",
  salary: "",
  status: "Active",
};

const EmployeeForm = ({editingEmployee,onSave,onCancel,saving,}) => {
    
  const [formData, setFormData] = useState(initialForm);

  useEffect(() => {
    if (editingEmployee) {
      setFormData({
        name: editingEmployee.name || "",
        email: editingEmployee.email || "",
        department: editingEmployee.department || "",
        position: editingEmployee.position || "",
        salary: editingEmployee.salary ?? "",
        status: editingEmployee.status || "Active",
      });
    } else {
      setFormData(initialForm);
    }
  }, [editingEmployee]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    onSave({
      ...formData,
      salary: Number(formData.salary),
    });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-xl shadow p-6 space-y-4"
    >
      <h2 className="text-xl font-bold text-gray-800">
        {editingEmployee ? "Edit Employee" : "Add Employee"}
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

        <input
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Employee name"
          required
          className="border rounded-lg p-3 w-full"
        />

        <input
          name="email"
          type="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="Email address"
          required
          className="border rounded-lg p-3 w-full"
        />

        <select
          name="department"
          value={formData.department}
          onChange={handleChange}
          required
          className="border rounded-lg p-3 w-full"
        >
          <option value="">Select department</option>
          <option value="IT">IT</option>
          <option value="HR">HR</option>
          <option value="Finance">Finance</option>
          <option value="Marketing">Marketing</option>
          <option value="Sales">Sales</option>
        </select>

        <input
          name="position"
          value={formData.position}
          onChange={handleChange}
          placeholder="Job position"
          required
          className="border rounded-lg p-3 w-full"
        />

        <input
          name="salary"
          type="number"
          min="0"
          value={formData.salary}
          onChange={handleChange}
          placeholder="Salary"
          required
          className="border rounded-lg p-3 w-full"
        />

        <select
          name="status"
          value={formData.status}
          onChange={handleChange}
          className="border rounded-lg p-3 w-full"
        >
          <option value="Active">Active</option>
          <option value="Inactive">Inactive</option>
        </select>

      </div>

      <div className="flex gap-3">
        <Button type="submit" disabled={saving}>
          {saving
            ? "Saving..."
            : editingEmployee
              ? "Update Employee"
              : "Add Employee"}
        </Button>

        <Button
          type="button"
          variant="secondary"
          onClick={onCancel}
        >
          Cancel
        </Button>
      </div>
    </form>
  );
};

export default EmployeeForm;