const EmployeeFilters = ({search,setSearch,department,setDepartment,status,setStatus,sortOrder,setSortOrder,}) => {

    return (
    <div className="bg-white p-4 rounded-xl shadow grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">

      <input
        type="text"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search employee..."
        className="border rounded-lg p-3 w-full"
      />

      <select
        value={department}
        onChange={(e) => setDepartment(e.target.value)}
        className="border rounded-lg p-3 w-full"
      >
        <option value="">All Departments</option>
        <option value="IT">IT</option>
        <option value="HR">HR</option>
        <option value="Finance">Finance</option>
        <option value="Marketing">Marketing</option>
        <option value="Sales">Sales</option>
      </select>

      <select
        value={status}
        onChange={(e) => setStatus(e.target.value)}
        className="border rounded-lg p-3 w-full"
      >
        <option value="">All Statuses</option>
        <option value="Active">Active</option>
        <option value="Inactive">Inactive</option>
      </select>

      <select
        value={sortOrder}
        onChange={(e) => setSortOrder(e.target.value)}
        className="border rounded-lg p-3 w-full"
      >
        <option value="asc">Name: A to Z</option>
        <option value="desc">Name: Z to A</option>
      </select>

    </div>
  );
};

export default EmployeeFilters;