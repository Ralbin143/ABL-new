import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  bookingData: {
    rideType: "oneway-trip",
    pickUpLocation: "",
    dropOffLocation: "",
  },
};

export const BookingFormSlice = createSlice({
  name: "booking-info",
  initialState,
  reducers: {
    setRideTypeLocationSliceItem: (state, action) => {
      state.bookingData.rideType = action.payload;
    },
    setPickupLocationSlice: (state, action) => {
      state.bookingData.pickUpLocation = action.payload;
    },
    setDropLocationSlice: (state, action) => {
      state.bookingData.dropOffLocation = action.payload;
    },
  },
});
export const {
  setRideTypeLocationSliceItem,
  setPickupLocationSlice,
  setDropLocationSlice,
} = BookingFormSlice.actions;
export default BookingFormSlice.reducer;
