import { createApi } from "@reduxjs/toolkit/query/react";
import { axiosBaseQuery } from "./baseQuery";

export const baseApi = createApi({
  reducerPath: "api",
  baseQuery: axiosBaseQuery(),
  tagTypes: [
    "Vehicles",
    "Vehicle",
    "Orders",
    "Order",
    "Customer",
    "Packages",
    "Package",
    "Tax",
    "AppSettings",
    "Wallet",
  ],
  endpoints: () => ({}),
});

export default baseApi;
