
import {createContext,useContext,useEffect,useState,} from "react";

import {registerUser,loginUser,getCurrentUser,getSession,refreshSession,logoutUser,} from "../services/authService";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const register = async (userData) => {
    return await registerUser(userData);
  };

  
  const login = async (credentials) => {
    const userData = await loginUser(credentials);

    setUser(userData);

    return userData;
  };

  const logout = () => {
    logoutUser();
    setUser(null);
  };

  useEffect(() => {
    const checkAuth = () => {
      try {
        let session = getSession();

        if (!session) {
          setUser(null);
          return;
        }

        // Refresh expired access token
        if (Date.now() > session.expiresAt) {
          session = refreshSession();
        }

        setUser(getCurrentUser());
      } catch (error) {
        logoutUser();
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    checkAuth();
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        register,
        login,
        logout,
        isAuthenticated: !!user,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error(
      "useAuth must be used inside AuthProvider"
    );
  }

  return context;
};
