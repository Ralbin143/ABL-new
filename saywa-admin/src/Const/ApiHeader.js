import axios from "axios";

const api_key = import.meta.env.VITE_APP_API_KEY;

export const getAuthToken = () => sessionStorage.getItem("wsstfaarvav");

export const instance = axios.create({
  headers: {
    "Content-Type": "application/json",
    "x-api-key": api_key,
  },
});

export const imageInstance = axios.create({
  headers: {
    "Content-Type": "multipart/form-data",
    "x-api-key": api_key,
  },
});

const attachToken = (config) => {
  const token = getAuthToken();
  if (token) {
    config.headers["x-auth-token"] = token;
  }
  return config;
};

instance.interceptors.request.use(attachToken);
imageInstance.interceptors.request.use(attachToken);

export default instance;
