import { baseApi } from "@/shared/api/baseApi";
import { TAX_URL, APP_SETTINGS } from "@/shared/config/apiConst";

export const settingsApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getTax: build.query({
      query: () => ({
        url: TAX_URL,
        method: "GET",
      }),
      providesTags: ["Tax"],
    }),
    getAppSettings: build.query({
      query: () => ({
        url: APP_SETTINGS,
        method: "GET",
      }),
      providesTags: ["AppSettings"],
      transformResponse: (response) =>
        Array.isArray(response) ? response[0] : response,
    }),
  }),
});

export const {
  useGetTaxQuery,
  useLazyGetTaxQuery,
  useGetAppSettingsQuery,
  useLazyGetAppSettingsQuery,
} = settingsApi;
