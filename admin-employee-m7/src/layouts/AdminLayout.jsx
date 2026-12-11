import { Outlet } from "react-router-dom";
import Sidebar from "../components/common/Sidebar";
import Header from "../components/common/Header";



const adminLinks = [
  { label: "Dashboard", path: "/admin" },
  { label: "Users", path: "/admin/users" },
  { label: "Employees", path: "/admin/employees" },
  { label: "Settings", path: "/admin/settings" },
  { label: "Profile", path: "/admin/profile" },
];

const AdminLayout = () =>{
  
  return (
    <div className="min-h-screen bg-gray-100">
      <Header title="Admin Panel" />

      <div className="flex">
        <Sidebar links={adminLinks} />

        <main className="flex-1 p-6">

          <Outlet />
          
        </main>
      </div>
    </div>
  );
}

export default AdminLayout;