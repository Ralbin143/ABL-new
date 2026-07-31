import axios from "axios";

const api_key = import.meta.env.VITE_APP_API_KEY;

export const getAuthToken = () => sessionStorage.getItem("company_token");

export const instance = axios.create({
  headers: {
    "Content-Type": "application/json",
    "x-api-key": api_key,
  },
});

instance.interceptors.request.use((config) => {
  const token = getAuthToken();
  if (token) {
    config.headers["x-auth-token"] = token;
  }
  return config;
});
