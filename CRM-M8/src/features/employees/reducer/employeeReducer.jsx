
const initialState = {
  employees: [
    {
      id: "1",
      name: "John Doe",
      email: "john@example.com",
      department: "IT",
      status: "Active",
    },
    {
      id: "2",
      name: "Sarah Smith",
      email: "sarah@example.com",
      department: "HR",
      status: "Active",
    },
    {
      id: "3",
      name: "David Brown",
      email: "david@example.com",
      department: "Finance",
      status: "Inactive",
    },
  ],
};

const employeeReducer = (state, action) => 
    {
  switch (action.type) {
    case "ADD_EMPLOYEE":
      return {
        ...state,
        employees: [...state.employees, action.payload],
      };

    case "EDIT_EMPLOYEE":
      return {
        ...state,
        employees: state.employees.map((employee) =>
          employee.id === action.payload.id
            ? action.payload
            : employee
        ),
      };

    case "DELETE_EMPLOYEE":
      return {
        ...state,
        employees: state.employees.filter(
          (employee) => employee.id !== action.payload
        ),
      };

    default:
      return state;
  }
}

export { initialState, employeeReducer };
