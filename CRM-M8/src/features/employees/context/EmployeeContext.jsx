
import { createContext, useContext, useEffect, useReducer } from "react";
import { initialState, employeeReducer } from "../reducer/employeeReducer";

const EmployeeContext = createContext(null);

const getSavedState = () => {
  try {
    const savedEmployees = localStorage.getItem("employees");

    if (savedEmployees) {
      return {
        employees: JSON.parse(savedEmployees),
      };
    }

    return initialState;
  } catch (error) {
    console.error("Error loading employees:", error);
    return initialState;
  }
}

export const EmployeeProvider = ({ children }) => {


  const [state, dispatch] = useReducer(employeeReducer,undefined,getSavedState);

  useEffect(() => {
    localStorage.setItem("employees", JSON.stringify(state.employees));
  }, [state.employees]);

  return (
    <EmployeeContext.Provider
      value={{ employees: state.employees, dispatch }}
    >
      {children}
    </EmployeeContext.Provider>
  );
}

export function useEmployees() {
  const context = useContext(EmployeeContext);

  if (!context) {
    throw new Error("useEmployees must be used inside EmployeeProvider");
  }

  return context;
}
