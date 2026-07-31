import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import customerService from "./CustomerService";
import UserService from "../Users/UserService";

const initialState = {
  customers: [],
  selectedCustomer: [],
  isLoading: false,
  isError: false,
  isSuccess: false,
};

export const ALLCUSTOMERS = createAsyncThunk(
  "get-allcustomers",
  async (customerData, thunkApi) => {
    try {
      return await customerService.getAllCustomers(customerData);
    } catch (error) {
      return thunkApi.rejectWithValue(error);
    }
  },
);

export const LIVECUSTOMERS = createAsyncThunk(
  "get-live-customers",
  async (customerData, thunkApi) => {
    try {
      return await customerService.getLiveCustomers(customerData);
    } catch (error) {
      return thunkApi.rejectWithValue(error);
    }
  },
);

export const UPDATE_CUSTOMERS = createAsyncThunk(
  "update-customers",
  async (customerData, thunkApi) => {
    try {
      return await customerService.updateCustomers(customerData);
    } catch (error) {
      return thunkApi.rejectWithValue(error);
    }
  },
);

export const DELETE_CUSTOMERS = createAsyncThunk(
  "delete-customers",
  async (customerData, thunkApi) => {
    try {
      return await customerService.deleteCustomers(customerData);
    } catch (error) {
      return thunkApi.rejectWithValue(error);
    }
  },
);

export const GET_SINGLE_CUSTOMER_SLICE_ITEM = createAsyncThunk(
  "get-single-user",
  async (data, thunkApi) => {
    try {
      return await UserService.getSingleUserData(data);
    } catch (error) {
      return thunkApi.rejectWithValue(error);
    }
  },
);

export const customerSlice = createSlice({
  name: "customers",
  initialState,
  reducers: {
    selectCustomer: (state, action) => {
      state.selectedCustomer = action.payload;
    },
  },
  extraReducers: (builders) => {
    builders
      .addCase(ALLCUSTOMERS.pending, (state) => {
        state.isLoading = true;
        state.isError = false;
        state.isSuccess = false;
      })
      .addCase(ALLCUSTOMERS.rejected, (state) => {
        state.isLoading = false;
        state.isError = true;
        state.isSuccess = false;
      })
      .addCase(ALLCUSTOMERS.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isError = false;
        state.isSuccess = true;
        state.customers = action.payload;
      })
      .addCase(LIVECUSTOMERS.pending, (state) => {
        state.isLoading = true;
        state.isError = false;
        state.isSuccess = false;
      })
      .addCase(LIVECUSTOMERS.rejected, (state) => {
        state.isLoading = false;
        state.isError = true;
        state.isSuccess = false;
      })
      .addCase(LIVECUSTOMERS.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isError = false;
        state.isSuccess = true;
        state.customers = action.payload;
      })
      .addCase(UPDATE_CUSTOMERS.pending, (state) => {
        state.isLoading = true;
        state.isError = false;
        state.isSuccess = false;
      })
      .addCase(UPDATE_CUSTOMERS.rejected, (state) => {
        state.isLoading = false;
        state.isError = true;
        state.isSuccess = false;
      })
      .addCase(UPDATE_CUSTOMERS.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isError = false;
        state.isSuccess = true;
        state.selectedCustomer = action.payload;
      })
      .addCase(DELETE_CUSTOMERS.pending, (state) => {
        state.isLoading = true;
        state.isError = false;
        state.isSuccess = false;
      })
      .addCase(DELETE_CUSTOMERS.rejected, (state) => {
        state.isLoading = false;
        state.isError = true;
        state.isSuccess = false;
      })
      .addCase(DELETE_CUSTOMERS.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isError = false;
        state.isSuccess = true;
        state.customers = action.payload;
      })
      .addCase(GET_SINGLE_CUSTOMER_SLICE_ITEM.pending, (state) => {
        state.isLoading = true;
        state.isError = false;
        state.isSuccess = false;
      })
      .addCase(GET_SINGLE_CUSTOMER_SLICE_ITEM.rejected, (state) => {
        state.isLoading = false;
        state.isError = true;
        state.isSuccess = false;
      })
      .addCase(GET_SINGLE_CUSTOMER_SLICE_ITEM.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isError = false;
        state.isSuccess = true;
        state.selectedCustomer = action.payload;
      });
  },
});
export const { selectCustomer } = customerSlice.actions;
export default customerSlice.reducer;
