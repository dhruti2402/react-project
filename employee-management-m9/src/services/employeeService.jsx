import axiosInstance from "../api/axiosInstance";

// get employees - search, filters, sorting and pagination
export const getEmployees = async (params) => {
  const response = await axiosInstance.get("/employees", {
    params,
  });

  return {
    employees: response.data,
    total: Number(response.headers["x-total-count"] || 0),
  };
};


export const getEmployeeById = async (id) => {
  const response = await axiosInstance.get(`/employees/${id}`);
  return response.data;
};


export const createEmployee = async (employeeData) => {
  const response = await axiosInstance.post(
    "/employees",
    employeeData
  );

  return response.data;
};

export const replaceEmployee = async (id, employeeData) => {
  const response = await axiosInstance.put(
    `/employees/${id}`,
    employeeData
  );

  return response.data;
};

export const deleteEmployee = async (id) => {
  const response = await axiosInstance.delete(`/employees/${id}`);
  return response.data;
};