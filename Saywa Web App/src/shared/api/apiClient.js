import axios from "axios";
import Cookies from "js-cookie";
import { getEnv } from '@/shared/lib/env';
import { BACKEND_BASE_URL } from "../config/apiConst";

const apiKey = getEnv("API_KEY");

const attachAuth = (config) => {
  const token =
    Cookies.get("token") ||
    sessionStorage.getItem("token") ||
    localStorage.getItem("token");
  if (token) {
    config.headers = {
      ...config.headers,
      Authorization: `Bearer ${token}`,
    };
  }
  return config;
};

export const instance = axios.create({
  baseURL: BACKEND_BASE_URL,
  headers: {
    "Content-Type": "application/json",
    "x-api-key": apiKey,
  },
});

export const image_instance = axios.create({
  baseURL: BACKEND_BASE_URL,
  headers: {
    "Content-Type": "multipart/form-data",
    "x-api-key": apiKey,
  },
});

instance.interceptors.request.use(attachAuth);
image_instance.interceptors.request.use(attachAuth);

/**
 * Prefer relative paths when calling via apiClient (baseURL applied).
 * Full URLs from apiConst still work (axios ignores baseURL for absolute URLs).
 */
export const apiClient = {
  get: (url, config) => instance.get(url, config),
  post: (url, data, config) => instance.post(url, data, config),
  put: (url, data, config) => instance.put(url, data, config),
  patch: (url, data, config) => instance.patch(url, data, config),
  delete: (url, config) => instance.delete(url, config),
  upload: (url, formData, config) =>
    image_instance.post(url, formData, config),
};

export default apiClient;
