import { baseApi } from "@/shared/api/baseApi";
import { PACKAGES_URL } from "@/shared/config/apiConst";

export const packagesApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getActivePackages: build.query({
      query: () => ({
        url: `${PACKAGES_URL}/get-active`,
        method: "POST",
      }),
      providesTags: ["Packages"],
    }),
    getSinglePackage: build.query({
      query: (data) => ({
        url: `${PACKAGES_URL}/get-single`,
        method: "POST",
        data,
      }),
      providesTags: (_r, _e, arg) => [
        { type: "Package", id: arg?.packageId || arg?._id || "single" },
      ],
    }),
  }),
});

export const {
  useGetActivePackagesQuery,
  useLazyGetActivePackagesQuery,
  useGetSinglePackageQuery,
  useLazyGetSinglePackageQuery,
} = packagesApi;
