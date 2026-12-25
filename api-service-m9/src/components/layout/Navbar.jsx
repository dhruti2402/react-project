import { Link, useNavigate, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import {
  isAuthenticated,
  getCurrentUser,
  logoutUser,
} from "../../services/authService";

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const [loggedIn, setLoggedIn] = useState(isAuthenticated());
  const [user, setUser] = useState(getCurrentUser());

  useEffect(() => {
    setLoggedIn(isAuthenticated());
    setUser(getCurrentUser());
  }, [location]);

  const handleLogout = () => {
    logoutUser();
    setLoggedIn(false);
    setUser(null);
    navigate("/login");
  };

  return (
    <nav className="bg-blue-600 text-white px-6 py-4">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <Link to="/" className="font-bold text-xl">
          API Project
        </Link>

        <div className="flex items-center gap-5">
          {loggedIn ? (
            <>
              <Link to="/products">Products</Link>

              <span>
                Hello, {user?.name}
              </span>

              <button
                onClick={handleLogout}
                className="bg-white text-blue-600 px-4 py-2 rounded-lg"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/register">Register</Link>
              <Link to="/login">Login</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;