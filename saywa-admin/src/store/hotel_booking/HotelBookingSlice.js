import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import hotelBookingService from "./HotelBookingService";

const initialState = {
  bookingsList: [],
  isLoading: false,
  isError: false,
  isSuccess: false,
};
export const ALL_HOTEL_BOOKING_SLICE_ITEM = createAsyncThunk(
  "get-hotel-bookings",
  async (data, thunkApi) => {
    try {
      return await hotelBookingService.getAllHotelBookings(data);
    } catch (error) {
      return thunkApi.rejectWithValue(error);
    }
  }
);

export const hotelBookingSlice = createSlice({
  name: "packages",
  initialState,
  reducers: {},
  extraReducers: (builders) => {
    builders
      .addCase(ALL_HOTEL_BOOKING_SLICE_ITEM.pending, (state) => {
        state.isLoading = true;
        state.isError = false;
        state.isSuccess = false;
      })
      .addCase(ALL_HOTEL_BOOKING_SLICE_ITEM.rejected, (state) => {
        state.isLoading = true;
        state.isError = true;
        state.isSuccess = false;
      })
      .addCase(ALL_HOTEL_BOOKING_SLICE_ITEM.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isError = false;
        state.isSuccess = true;
        state.bookingsList = action.payload;
      });
  },
});
export default hotelBookingSlice.reducer;
