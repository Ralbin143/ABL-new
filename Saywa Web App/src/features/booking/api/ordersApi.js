import { baseApi } from "@/shared/api/baseApi";
import {
  CANCEL_TRIP_DATA,
  GET_TRIP_DATA,
  NEW_TRIP,
  SINGLE_TRIP_DATA,
  UPDATE_TRIP_DATE_URL,
} from "@/shared/config/apiConst";

export const ordersApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    createOrder: build.mutation({
      query: (orderData) => ({
        url: NEW_TRIP,
        method: "POST",
        data: orderData,
      }),
      invalidatesTags: ["Orders"],
    }),
    createFreeOrder: build.mutation({
      query: (orderData) => ({
        url: `${NEW_TRIP}-free`,
        method: "POST",
        data: orderData,
      }),
      invalidatesTags: ["Orders"],
    }),
    getOrders: build.mutation({
      query: (orderData) => ({
        url: GET_TRIP_DATA,
        method: "POST",
        data: orderData,
      }),
      invalidatesTags: ["Orders"],
    }),
    cancelOrder: build.mutation({
      query: (orderData) => ({
        url: CANCEL_TRIP_DATA,
        method: "POST",
        data: orderData,
      }),
      invalidatesTags: ["Orders", "Order"],
    }),
    getSingleOrder: build.query({
      query: (orderData) => ({
        url: SINGLE_TRIP_DATA,
        method: "POST",
        data: orderData,
      }),
      providesTags: (_r, _e, arg) => [
        { type: "Order", id: arg?.tripId || arg?._id || "single" },
      ],
    }),
    rescheduleOrder: build.mutation({
      query: (orderData) => ({
        url: UPDATE_TRIP_DATE_URL,
        method: "POST",
        data: orderData,
      }),
      invalidatesTags: ["Orders", "Order"],
    }),
  }),
});

export const {
  useCreateOrderMutation,
  useCreateFreeOrderMutation,
  useGetOrdersMutation,
  useCancelOrderMutation,
  useGetSingleOrderQuery,
  useLazyGetSingleOrderQuery,
  useRescheduleOrderMutation,
} = ordersApi;
