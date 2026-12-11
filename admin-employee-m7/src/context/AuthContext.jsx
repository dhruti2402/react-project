import { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {

  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem("user")

    return savedUser ? JSON.parse(savedUser) : null;
  });

  const [registeredUser, setRegisteredUser] = useState(() => {
    const savedUsers = localStorage.getItem("registeredUser");

    if (savedUsers && savedUsers !== "undefined") {
      return JSON.parse(savedUsers);
    }

    return [
      {
        name: "Admin",
        email: "admin@gmail.com",
        password: "admin123",
        role: "admin",
      },
    ];
  });


  useEffect(() => {
    if (user) {
      localStorage.setItem("user", JSON.stringify(user))
    } else {
      localStorage.removeItem("user")
    }
  }, [user])

  useEffect(() => {
    localStorage.setItem("registeredUser", JSON.stringify(registeredUser))
  }, [registeredUser])

  const isAuthenticated = user !== null;


  const register = (userData) => {
    const alreadyExists = registeredUser.some((existingUser) => existingUser.email === userData.email)

    if (alreadyExists) {
      return false
    }

    const newUser = {
      ...userData,
      role: "employee"
    }

    setRegisteredUser((prev) => [...prev, newUser])

    return true;

  }


  const login = (userData) => {
    setUser(userData);
  };


  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated,
        registeredUser,
        register,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}


export const useAuth = () => {
  return useContext(AuthContext);
}