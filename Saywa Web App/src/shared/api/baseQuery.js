import { apiClient } from "./apiClient";

/**
 * Axios-backed baseQuery for RTK Query.
 * `url` may be absolute (ApiConst) or a path relative to BASE_URL.
 */
export const axiosBaseQuery =
  () =>
  async ({ url, method = "GET", data, params, headers }) => {
    try {
      const upper = (method || "GET").toUpperCase();
      let response;

      if (upper === "GET") {
        response = await apiClient.get(url, { params, headers });
      } else if (upper === "DELETE") {
        response = await apiClient.delete(url, { params, headers });
      } else if (upper === "PUT") {
        response = await apiClient.put(url, data, { params, headers });
      } else if (upper === "PATCH") {
        response = await apiClient.patch(url, data, { params, headers });
      } else {
        response = await apiClient.post(url, data, { params, headers });
      }

      return { data: response.data };
    } catch (axiosError) {
      return {
        error: {
          status: axiosError.response?.status,
          data: axiosError.response?.data || axiosError.message,
        },
      };
    }
  };

export default axiosBaseQuery;
