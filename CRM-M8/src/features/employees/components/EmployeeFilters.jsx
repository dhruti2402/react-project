
import Input from "../../../components/common/Input";
import Select from "../../../components/common/Select";

const EmployeeFilters = ({search,setSearch,department,setDepartment,status,setStatus}) => {

  return (
    <div className="grid gap-4 rounded-xl border bg-white p-4 md:grid-cols-3">

      <Input
        label="Search Employees"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search name or email..."
      />

      <Select
        label="Department"
        value={department}
        onChange={(e) => setDepartment(e.target.value)}
        options={[
          { value: "All", label: "All Departments" },
          { value: "IT", label: "IT" },
          { value: "HR", label: "HR" },
          { value: "Finance", label: "Finance" },
          { value: "Marketing", label: "Marketing" },
        ]}
      />

      <Select
        label="Status"
        value={status}
        onChange={(e) => setStatus(e.target.value)}
        options={[
          { value: "All", label: "All Statuses" },
          { value: "Active", label: "Active" },
          { value: "Inactive", label: "Inactive" },
        ]}
      />
    </div>
  );
}

export default EmployeeFilters;
