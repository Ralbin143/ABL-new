import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  returnData: {
    noOfPassengers: "1",
    meetAndGreet: "No",
    gratuityAmount: 0,
    noOfBags: 1,
    checkedBagCount: 1,
    carryOnBagsCount: 0,
    needWheelChair: "No",
    returnCharge: 0,
    returnDistance: 0,
    returnViaSameRoute: "Yes",
    returnNightCharge: "Day",
    returnFlightInfo: "",
    returnShortDescription: "",
    seats: [],
  },
};

export const returnSlice = createSlice({
  name: "return_data",
  initialState,
  reducers: {
    setNoOfPassengers: (state, action) => {
      state.returnData.noOfPassengers = action.payload;
    },
    setMeetAndGreet: (state, action) => {
      state.returnData.meetAndGreet = action.payload;
    },
    setGratuityAmount: (state, action) => {
      state.returnData.gratuityAmount = action.payload;
    },
    setNoOfBags: (state, action) => {
      state.returnData.noOfBags = action.payload;
    },
    setCheckedBagCount: (state, action) => {
      state.returnData.checkedBagCount = action.payload;
    },
    setCarryOnBagsCount: (state, action) => {
      state.returnData.carryOnBagsCount = action.payload;
    },
    setNeedWheelChair: (state, action) => {
      state.returnData.needWheelChair = action.payload;
    },
    setSeats: (state, action) => {
      state.returnData.seats = action.payload;
    },
    setReturnCharge: (state, action) => {
      state.returnData.returnCharge = action.payload;
    },
    setReturnDistance: (state, action) => {
      state.returnData.returnDistance = action.payload;
    },
    setReturnViaSameRoute: (state, action) => {
      state.returnData.returnViaSameRoute = action.payload;
    },
    setReturnNightCharge: (state, action) => {
      state.returnData.returnNightCharge = action.payload;
    },
    setReturnFlightInfo: (state, action) => {
      state.returnData.returnFlightInfo = action.payload;
    },
    setReturnShortDescription: (state, action) => {
      state.returnData.returnShortDescription = action.payload;
    },
  },
});

export const {
  setNoOfPassengers,
  setMeetAndGreet,
  setGratuityAmount,
  setNoOfBags,
  setCheckedBagCount,
  setCarryOnBagsCount,
  setNeedWheelChair,
  setSeats,
  setReturnCharge,
  setReturnDistance,
  setReturnViaSameRoute,
  setReturnNightCharge,
  setReturnFlightInfo,
  setReturnShortDescription,
} = returnSlice.actions;
export default returnSlice.reducer;
