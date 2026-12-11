
import { useState } from "react";
import { useNavigate, useLocation, Link } from "react-router-dom";


import { useAuth } from "../context/AuthContext";
import Input from "../components/common/Input";
import Button from "../components/common/Button";

const Login = () => {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("")

  const { login, registeredUser } = useAuth();

  const navigate = useNavigate();

  const location = useLocation();

  const handleLogin = (e) => {
    e.preventDefault();

    const existingUser = registeredUser.find((user) =>
      user.email === email &&
      user.password === password
    );

    if (!existingUser) {
      setMessage("Invalid email or password.");
      return;
    }

    login(existingUser);


    const from = location.state?.from?.pathname;
    const dashboard =
      existingUser.role === "admin" ? "/admin" : "/employee";

    navigate(from || dashboard, { replace: true });
  };



  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <div className="w-full max-w-md bg-white p-8 rounded-xl shadow-lg">
        <h1 className="text-2xl font-bold text-center mb-6">
          Login
        </h1>

        <form onSubmit={handleLogin} className="space-y-4">
          <Input
            label="Email"
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <Input
            label="Password"
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          {message && (
            <p className="text-red-500 text-sm">{message}</p>
          )}

          <Button type="submit" variant="primary">
            Login
          </Button>
        </form>

        <p className="text-center text-gray-600 mt-4">
          Don't have an account?{" "}
          <Link
            to="/register"
            className="text-blue-600 font-semibold hover:underline"
          >
            Register
          </Link>
        </p>

      </div>
    </div>
  );
}

export default Login;
