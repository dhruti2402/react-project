import { useState } from "react";


import useUsers from "../features/users/hooks/useUsers";
import UserList from "../features/users/components/UserList";
import Loader from "../components/common/Loader";
import Dropdown from "../components/common/Dropdown";

function UsersPage() {
  const { users, loading } = useUsers();
  const [role, setRole] = useState("")


  if (loading) {
    return <Loader />;
  }

  
  const roleOptions = [
    { label: "All Roles", value: "" },
    { label: "Admin", value: "admin" },
    { label: "User", value: "user" },
  ];


  const filteredUsers = role
    ? users.filter((user) => user.role.toLowerCase() === role)
    : users

  return (
    <div>
      <h1 className="mb-6 text-3xl font-bold text-gray-800">
        Users
      </h1>

      <Dropdown
        label="Filter by Role"
        options={roleOptions}
        value={role}
        onChange={(e) => setRole(e.target.value)}
      />

      <UserList users={filteredUsers} />
    </div>
  );
}

export default UsersPage;
