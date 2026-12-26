import { Link, useLocation, useNavigate } from "react-router-dom";
import LoginForm from "../components/auth/LoginForm";

const LoginPage = () => {
    const navigate = useNavigate();

    const location = useLocation();

    const from = location.state?.from || "/dashboard";

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
            <div className="bg-white p-8 rounded-xl shadow-md w-full max-w-md">

                <h1 className="text-2xl font-bold text-center mb-2">
                    Welcome Back
                </h1>

                <p className="text-gray-500 text-center mb-6">
                    Login to your account
                </p>

                <LoginForm onSuccess={() => navigate(from, { replace: true })} />

                <p className="text-center mt-5">
                    Don't have an account?{" "}
                    <Link to="/register" className="text-blue-600 font-medium">
                        Register
                    </Link>
                </p>

            </div>
        </div>
    );
};

export default LoginPage;