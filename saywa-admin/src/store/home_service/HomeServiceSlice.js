import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import homeServiceDataProvider from "./HomeServiceDataProvider";

const initialState = {
  homeServiceList: [],
  isLoading: false,
  isError: false,
  isSuccess: false,
};
export const GET_HOME_SERVICE_SLICE_ITEM = createAsyncThunk(
  "get_home_service",
  async (thunkApi) => {
    try {
      return await homeServiceDataProvider.getHomeService();
    } catch (error) {
      return thunkApi.rejectWithValue(error);
    }
  }
);

export const UPDATE_HOME_SERVICE_SLICE_ITEM = createAsyncThunk(
  "update_home_service",
  async (data, thunkApi) => {
    try {
      return await homeServiceDataProvider.updateHomeService(data);
    } catch (error) {
      return thunkApi.rejectWithValue(error);
    }
  }
);
export const homeServiceSlice = createSlice({
  name: "Home-Service",
  initialState,
  reducers: {},
  extraReducers: (builders) => {
    builders
      .addCase(GET_HOME_SERVICE_SLICE_ITEM.pending, (state) => {
        state.isLoading = true;
        state.isError = false;
        state.isSuccess = false;
      })
      .addCase(GET_HOME_SERVICE_SLICE_ITEM.rejected, (state) => {
        state.isLoading = false;
        state.isError = true;
        state.isSuccess = false;
      })
      .addCase(GET_HOME_SERVICE_SLICE_ITEM.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isError = false;
        state.isSuccess = true;
        state.homeServiceList = action.payload;
      })
      .addCase(UPDATE_HOME_SERVICE_SLICE_ITEM.pending, (state) => {
        state.isLoading = true;
        state.isError = false;
        state.isSuccess = false;
      })
      .addCase(UPDATE_HOME_SERVICE_SLICE_ITEM.rejected, (state) => {
        state.isLoading = false;
        state.isError = true;
        state.isSuccess = false;
      })
      .addCase(UPDATE_HOME_SERVICE_SLICE_ITEM.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isError = false;
        state.isSuccess = true;
        state.homeServiceList = action.payload;
      });
  },
});
export default homeServiceSlice.reducer;
