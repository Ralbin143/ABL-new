import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import DashboardService from "./DashboardService";

const initialState = {
  dashboardData: [],
  dashboardDataNew: [],
  isLoading: false,
  isSuccess: false,
  isError: false,
};

export const getDashboardDataSliceItem = createAsyncThunk(
  "get-dahboard-items",
  async (data, thunkApi) => {
    try {
      return await DashboardService.getDashboardData(data);
    } catch (error) {
      return thunkApi.rejectWithValue(error);
    }
  },
);

export const DashboardDataSliceItem = createAsyncThunk(
  "get-dashboard-xx",
  async (data, thunkApi) => {
    try {
      return await DashboardService.dashboardData(data);
    } catch (error) {
      return thunkApi.rejectWithValue(error);
    }
  },
);

export const DASHBOARD_SLICE = createSlice({
  name: "dashboard",
  initialState,
  reducers: {},
  extraReducers: (builders) => {
    builders
      .addCase(getDashboardDataSliceItem.pending, (state) => {
        state.isError = false;
        state.isSuccess = false;
        state.isLoading = true;
      })
      .addCase(getDashboardDataSliceItem.rejected, (state) => {
        state.isError = true;
        state.isSuccess = false;
        state.isLoading = false;
      })
      .addCase(getDashboardDataSliceItem.fulfilled, (state, action) => {
        state.isError = false;
        state.isSuccess = true;
        state.isLoading = false;
        state.dashboardData = action.payload;
      })
      .addCase(DashboardDataSliceItem.pending, (state) => {
        state.isError = false;
        state.isSuccess = false;
        state.isLoading = true;
      })
      .addCase(DashboardDataSliceItem.rejected, (state) => {
        state.isError = true;
        state.isSuccess = false;
        state.isLoading = false;
      })
      .addCase(DashboardDataSliceItem.fulfilled, (state, action) => {
        state.isError = false;
        state.isSuccess = true;
        state.isLoading = false;
        state.dashboardDataNew = action.payload;
      });
  },
});

export default DASHBOARD_SLICE.reducer;
