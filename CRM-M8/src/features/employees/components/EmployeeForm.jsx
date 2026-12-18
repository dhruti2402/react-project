
import { useEffect, useState } from "react";

import Input from "../../../components/common/Input";
import Select from "../../../components/common/Select";
import Button from "../../../components/common/Button";

const departments = [
  { value: "IT", label: "IT" },
  { value: "HR", label: "HR" },
  { value: "Finance", label: "Finance" },
  { value: "Marketing", label: "Marketing" },
];

const initialForm = {
  name: "",
  email: "",
  department: "IT",
  status: "Active",
};

const EmployeeForm = ({ employee, onSave, onCancel }) => {

  const [formData, setFormData] = useState(initialForm);

  useEffect(() => {
    if (employee) {
      setFormData({
        name: employee.name,
        email: employee.email,
        department: employee.department,
        status: employee.status,
      });
    } else {
      setFormData(initialForm);
    }
  }, [employee]);

  const handleChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    onSave(formData);

    setFormData(initialForm);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-xl border bg-white p-5 shadow-sm"
    >
      <h2 className="mb-4 text-lg font-bold">
        {employee ? "Edit Employee" : "Add Employee"}
      </h2>

      <div className="grid gap-4 sm:grid-cols-2">
        <Input
          label="Employee Name"
          value={formData.name}
          onChange={(e) => handleChange("name", e.target.value)}
          placeholder="Enter name"
          required
        />

        <Input
          label="Email"
          type="email"
          value={formData.email}
          onChange={(e) => handleChange("email", e.target.value)}
          placeholder="Enter email"
          required
        />

        <Select
          label="Department"
          value={formData.department}
          onChange={(e) => handleChange("department", e.target.value)}
          options={departments}
        />

        <Select
          label="Status"
          value={formData.status}
          onChange={(e) => handleChange("status", e.target.value)}
          options={[
            { value: "Active", label: "Active" },
            { value: "Inactive", label: "Inactive" },
          ]}
        />
      </div>

      <div className="mt-5 flex gap-2">
        <Button type="submit">
          {employee ? "Update Employee" : "Add Employee"}
        </Button>

        {employee && (
          <Button variant="secondary" onClick={onCancel}>
            Cancel
          </Button>
        )}
      </div>
    </form>
  );
}

export default EmployeeForm;
