
import { Link } from "react-router-dom";

const Home = () => {
    
    return (
        <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">
            <div className="bg-white shadow-xl rounded-2xl p-10 max-w-lg w-full text-center">

                <h1 className="text-3xl font-bold text-gray-800 mb-4">
                    Admin & Employee Management System
                </h1>

                <p className="text-gray-500 mb-8">
                    Welcome! Please login or register to continue.
                </p>

                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    
                    <Link
                        to="/login"
                        className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition"
                    >
                        Login
                    </Link>

                    <Link
                        to="/register"
                        className="bg-green-600 text-white px-8 py-3 rounded-lg hover:bg-green-700 transition"
                    >
                        Register
                    </Link>
                </div>

            </div>
        </div>
    );
};

export default Home;
