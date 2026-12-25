import axios from "axios";

const axiosInstance = axios.create({

  baseURL: import.meta.env.VITE_API_BASE_URL,

  timeout: 10000,

  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },

});


// request interceptor
axiosInstance.interceptors.request.use(

  (config) => {

    const token = localStorage.getItem("accessToken");

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },

  (error) => {
    return Promise.reject(error);
  }

);

//response interceptor
axiosInstance.interceptors.response.use(

  (response) => {
    return response;
  },

  (error) => {
    return Promise.reject(handleApiError(error));
  }

);


export default axiosInstance;