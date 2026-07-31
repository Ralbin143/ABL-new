import { baseApi } from "@/shared/api/baseApi";
import {
  GET_CUSTOMER,
  UPDATE_CUSTOMER,
  GET_WALLET_BALANCE,
  SIGNUP_WITH_EMAIL,
  SIGN_IN_WITH_GOOGLE,
  CHECK_EXIST_USER,
  CHECK_EXIST_MOBILE_USER,
  RESET_PASSWORD_LINK,
  UPDATE_USER_PHONE,
} from "@/shared/config/apiConst";

export const customerApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getCustomer: build.query({
      query: (custData) => ({
        url: GET_CUSTOMER,
        method: "POST",
        data: custData,
      }),
      transformResponse: (response) => response?.data ?? response,
      providesTags: ["Customer"],
    }),
    updateCustomer: build.mutation({
      query: (data) => ({
        url: UPDATE_CUSTOMER,
        method: "POST",
        data,
      }),
      invalidatesTags: ["Customer"],
    }),
    getWalletBalance: build.query({
      query: (data) => ({
        url: GET_WALLET_BALANCE,
        method: "POST",
        data,
      }),
      providesTags: ["Wallet"],
    }),
    signupWithEmail: build.mutation({
      query: (data) => ({
        url: SIGNUP_WITH_EMAIL,
        method: "POST",
        data,
      }),
    }),
    signInWithGoogleApi: build.mutation({
      query: (data) => ({
        url: SIGN_IN_WITH_GOOGLE,
        method: "POST",
        data,
      }),
    }),
    checkExistUser: build.mutation({
      query: (data) => ({
        url: CHECK_EXIST_USER,
        method: "POST",
        data,
      }),
    }),
    checkExistMobileUser: build.mutation({
      query: (data) => ({
        url: CHECK_EXIST_MOBILE_USER,
        method: "POST",
        data,
      }),
    }),
    resetPasswordLink: build.mutation({
      query: (data) => ({
        url: RESET_PASSWORD_LINK,
        method: "POST",
        data,
      }),
    }),
    updateUserPhone: build.mutation({
      query: (data) => ({
        url: UPDATE_USER_PHONE,
        method: "POST",
        data,
      }),
    }),
  }),
});

export const {
  useGetCustomerQuery,
  useLazyGetCustomerQuery,
  useUpdateCustomerMutation,
  useGetWalletBalanceQuery,
  useLazyGetWalletBalanceQuery,
  useSignupWithEmailMutation,
  useSignInWithGoogleApiMutation,
  useCheckExistUserMutation,
  useCheckExistMobileUserMutation,
  useResetPasswordLinkMutation,
  useUpdateUserPhoneMutation,
} = customerApi;
