import { instance, imageInstance } from "../Const/ApiHeader";

/**
 * Central API client — components/features should import from here
 * instead of using axios directly.
 */
export const apiClient = {
  get: (url, config) => instance.get(url, config),
  post: (url, data, config) => instance.post(url, data, config),
  put: (url, data, config) => instance.put(url, data, config),
  patch: (url, data, config) => instance.patch(url, data, config),
  delete: (url, config) => instance.delete(url, config),
  upload: (url, formData, config) =>
    imageInstance.post(url, formData, config),
};

export { instance, imageInstance };
export default apiClient;
