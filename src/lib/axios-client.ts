
import axios, { AxiosError } from "axios";

export const baseURL = import.meta.env.VITE_API_BASE_URL;

const API = axios.create({
  baseURL,
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
  },
});

// Response interceptor
API.interceptors.response.use(
  (response) => response,

  (error: AxiosError<{ message?: string }>) => {
    if (error.response) {
      console.error("API Error:", {
        status: error.response.status,
        message: error.response.data?.message,
        data: error.response.data,
      });
    } else if (error.request) {
      console.error(
        "Network Error: Server did not respond.",
        error.message
      );
    } else {
      console.error("Request Setup Error:", error.message);
    }

    return Promise.reject(error);
  }
);

export default API;
