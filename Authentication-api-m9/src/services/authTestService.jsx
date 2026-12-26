
import axiosInstance from "../api/axiosInstance";

export const testUnauthorizedRequest = async () => {
  try {
    const response = await axiosInstance.get(
      "/auth/me",
      {
        headers: {
          Authorization: "Bearer invalid-token",
        },
      }
    );

    return response.data;
  } catch (error) {
    console.log(
      "Unauthorized API status:",
      error.response?.status
    );

    throw error;
  }
};

export const testForbiddenRequest = async () => {
  try {
    const response = await axiosInstance.get(
      "/test-forbidden"
    );

    return response.data;
  } catch (error) {
    console.log(
      "Forbidden API status:",
      error.response?.status
    );

    throw error;
  }
};
