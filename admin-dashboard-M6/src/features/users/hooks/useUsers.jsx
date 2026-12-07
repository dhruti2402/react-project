
import { useState, useEffect } from "react";
import { getUsers } from "../services/userService";

const useUsers = () => {
  
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const data = getUsers();

    setUsers(data);
    setLoading(false);
  }, []);

  return {
    users,
    loading,
  };
}

export default useUsers;
