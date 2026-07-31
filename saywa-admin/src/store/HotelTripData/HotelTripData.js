import { createSlice } from "@reduxjs/toolkit";

const initalState = {
  fromLocation: "",
  toLocation: "",
  staffId: "",
  hotelId: "",
  hotelBookingId: "",
  discount: 0,
};

export const HOTEL_TRIP_DATA_SLICE = createSlice({
  name: "HOTEL_TRIP_DATA_SLICE",
  initialState: initalState,
  reducers: {
    setFromLocation: (state, action) => {
      state.fromLocation = action.payload;
    },
    setToLocation: (state, action) => {
      state.toLocation = action.payload;
    },
    setStaffId: (state, action) => {
      state.staffId = action.payload;
    },
    setHotelId: (state, action) => {
      state.hotelId = action.payload;
    },
    setHotelBookingId: (state, action) => {
      state.hotelBookingId = action.payload;
    },
    setHotelDiscountValue: (state, action) => {
      state.discount = action.payload;
    },
  },
});

export const {
  setFromLocation,
  setToLocation,
  setStaffId,
  setHotelId,
  setHotelBookingId,
  setHotelDiscountValue,
} = HOTEL_TRIP_DATA_SLICE.actions;
export default HOTEL_TRIP_DATA_SLICE.reducer;
