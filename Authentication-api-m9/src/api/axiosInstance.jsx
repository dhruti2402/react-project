
import axios from "axios";

import {getSession,refreshSession,logoutUser,} from "../services/authService";

const axiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  timeout: 5000,
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
});

axiosInstance.interceptors.request.use(
  (config) => {
    const session = getSession();

    if (session?.accessToken) {
      config.headers.Authorization =
        `Bearer ${session.accessToken}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

axiosInstance.interceptors.response.use(
  (response) => response,

  async (error) => {
    const originalRequest = error.config;

    if (
      error.response?.status === 401 &&
      originalRequest &&
      !originalRequest._retry
    ) {
      originalRequest._retry = true;

      try {
        const newSession = refreshSession();

        originalRequest.headers.Authorization =
          `Bearer ${newSession.accessToken}`;

        return axiosInstance(originalRequest);
      } catch (refreshError) {
        logoutUser();

        window.dispatchEvent(
          new Event("auth:logout")
        );

        return Promise.reject(refreshError);
      }
    }

    if (error.response?.status === 403) {
      console.error(
        "403 Forbidden: You don't have permission."
      );
    }

    return Promise.reject(error);
  }
);

export default axiosInstance;
