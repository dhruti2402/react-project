
import { Outlet } from "react-router-dom";
import Navbar from "../common/Navbar";

const AppLayout = () => {
    return (
        <div className="min-h-screen bg-gray-50">
            <Navbar />

            <main className="mx-auto max-w-7xl p-5 md:p-8">
                <Outlet />
            </main>
        </div>
    );
};

export default AppLayout;
