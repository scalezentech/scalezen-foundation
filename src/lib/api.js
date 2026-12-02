import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:3000/api",
  withCredentials: true,
  timeout: 15000,
  headers: {
    "Content-Type": "application/json",
  },
});

/**
 * Extracts a clean user-facing error message from an Axios error.
 */
export const getApiError = (
  error,
  fallback = "Something went wrong. Please try again.",
) => {
  const status = error?.response?.status;
  if (status && status >= 500) {
    return fallback;
  }
  return error?.response?.data?.message || error?.message || fallback;
};

export default api;
