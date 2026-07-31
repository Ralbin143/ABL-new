import { baseApi } from "@/shared/api/baseApi";
import {
  GET_VEHICLE_LIST,
  GET_SINGLE_VEHICLE,
} from "@/shared/config/apiConst";

export const vehiclesApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getVehicles: build.query({
      query: () => ({
        url: GET_VEHICLE_LIST,
        method: "POST",
      }),
      providesTags: ["Vehicles"],
    }),
    getSingleVehicle: build.query({
      query: (vehicleData) => ({
        url: GET_SINGLE_VEHICLE,
        method: "POST",
        data: vehicleData,
      }),
      providesTags: (_r, _e, arg) => [
        { type: "Vehicle", id: arg?.vehicleId || arg?._id || "single" },
      ],
    }),
  }),
});

export const {
  useGetVehiclesQuery,
  useLazyGetVehiclesQuery,
  useGetSingleVehicleQuery,
  useLazyGetSingleVehicleQuery,
} = vehiclesApi;
