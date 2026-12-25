import axiosInstance from "../api/axiosInstance";

export const registerUser = async (userData) => {
  const response = await axiosInstance.post(
    "/users/add",
    userData
  );

  return response.data;
};

export const getUsers = async () => {
  const response = await axiosInstance.get("/users");

  return response.data;
};

export const getUserById = async (id) => {
  const response = await axiosInstance.get(`/users/${id}`);

  return response.data;
};

export const updateUser = async (id, userData) => {
  const response = await axiosInstance.patch(
    `/users/${id}`,
    userData
  );

  return response.data;
};

export const deleteUser = async (id) => {
  const response = await axiosInstance.delete(`/users/${id}`);

  return response.data;
};