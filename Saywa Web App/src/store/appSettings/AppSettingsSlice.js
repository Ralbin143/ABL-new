import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import APP_SETTINGS_LIST from "./AppSettingsService";

const initialState = {
  bookingFormTab: "oneway-trip",
  appSettings: [],
  isLoading: false,
  isError: false,
  isSuccess: false,
};

export const getAppSettingsSliceItem = createAsyncThunk(
  "get/app_settings",
  async (thunkAPI) => {
    try {
      return await APP_SETTINGS_LIST.getAppSettings();
    } catch (error) {
      return thunkAPI.rejectWithValue(error);
    }
  }
);

export const appSettingsSlice = createSlice({
  name: "app_settings",
  initialState,
  reducers: {
    setBookingFormTab: (state, action) => {
      state.bookingFormTab = action.payload;
    },
  },
  extraReducers: (builders) => {
    builders
      .addCase(getAppSettingsSliceItem.pending, (state) => {
        state.isLoading = true;
        state.isError = false;
        state.isSuccess = false;
      })
      .addCase(getAppSettingsSliceItem.rejected, (state) => {
        state.isLoading = false;
        state.isError = true;
        state.isSuccess = false;
      })
      .addCase(getAppSettingsSliceItem.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isError = false;
        state.isSuccess = true;
        state.appSettings = action.payload[0];
      });
  },
});
export const { setBookingFormTab } = appSettingsSlice.actions;
export default appSettingsSlice.reducer;
