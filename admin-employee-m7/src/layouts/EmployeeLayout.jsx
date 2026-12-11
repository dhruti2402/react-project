import { Outlet } from "react-router-dom";
import Header from "../components/common/Header";
import Sidebar from "../components/common/Sidebar";


const employeeLinks = [
    { label: "Dashboard", path: "/employee" },
    { label: "My Profile", path: "/employee/profile" },
    { label: "My Tasks", path: "/employee/tasks" },
];

const EmployeeLayout = () => {
    return (
        <div className="min-h-screen bg-gray-100">

            <Header title="Employee Panel" />

            <div className="flex">
                <Sidebar links={employeeLinks} />

                <main className="flex-1 p-6">
                    <Outlet />
                </main>
            </div>
        </div>
    );
}

export default EmployeeLayout;