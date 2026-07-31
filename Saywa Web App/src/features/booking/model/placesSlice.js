import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  locations: {
    isPrimeTime: "No",
    meetAndGreet: "No",
    meetGreetCost: 0,
    seats: [],
    shortDescription: "",
    noOfPassengers: "1",
    noOfBags: 0,
    tripOccasion: "Airport transfer",
    tripOccasionDetails: "",
    needWheelChair: "No",
    flightInformation: "",
    gratuity: "8",
    carryBags: 0,
    checkedBags: 0,
    discount: 0,
    voucherCode: "",
    walletAmount: "",
    multicityData: [],
    additionalPassengerDetails: [
      {
        passengerName: "",
        passengerContactNo: "",
      },
    ],
  },
};

export const locationSlice = createSlice({
  name: "locations",
  initialState,
  reducers: {
    location: (state, action) => {
      state.locations = action.payload;
    },
    setNightChargeReducer: (state, action) => {
      state.locations.isPrimeTime = action.payload;
    },
    setMeetAndGreetReducer: (state, action) => {
      state.locations.meetAndGreet = action.payload;
    },
    setMeetGreetCostReducer: (state, action) => {
      state.meetGreetCost = action.payload;
    },
    setAdditionalSeatReducer: (state, action) => {
      state.locations.seats = action.payload;
    },
    setShortDescriptionReducer: (state, action) => {
      state.locations.shortDescription = action.payload;
    },
    setNoOfPassengerReducer: (state, action) => {
      state.locations.noOfPassengers = action.payload;
    },
    setNoOfBagsReducer: (state, action) => {
      state.locations.noOfBags = action.payload;
    },
    setTripOccasionReducer: (state, action) => {
      state.locations.tripOccasion = action.payload;
    },
    setTripOccasionDetailsReducer: (state, action) => {
      state.locations.tripOccasionDetails = action.payload;
    },
    setNeedWheelChairReducer: (state, action) => {
      state.locations.needWheelChair = action.payload;
    },
    setGratuityReducer: (state, action) => {
      state.locations.gratuity = action.payload;
    },
    setFightInformationReducer: (state, action) => {
      state.locations.flightInformation = action.payload;
    },
    setCarryBagReducer: (state, action) => {
      state.locations.carryBags = action.payload;
    },
    setCheckedBagReducer: (state, action) => {
      state.locations.checkedBags = action.payload;
    },
    setDiscountReducer: (state, action) => {
      state.locations.discount = action.payload;
    },
    setReferalCodeReducer: (state, action) => {
      state.locations.voucherCode = action.payload;
    },
    setWalletAmountReducer: (state, action) => {
      state.locations.walletAmount = action.payload;
    },
    setMultiCityFlightInfoReducer: (state, action) => {
      state.locations.multicityData[action.payload.index].flightInformation =
        action.payload.value;
    },
    setMultiCityShortDescriptionReducer: (state, action) => {
      state.locations.multicityData[action.payload.index].shortDescription =
        action.payload.value;
    },
    setMulticityMeetAndGreetReducer: (state, action) => {
      state.locations.multicityData[action.payload.index].meetAndGreet =
        action.payload.value;
    },
    setMultiCityGratuityReducer: (state, action) => {
      state.locations.multicityData[action.payload.index].gratuity =
        action.payload.value;
    },
    setMultiCityCarSeatReducer: (state, action) => {
      state.locations.multicityData[action.payload.index].additionalSeats =
        action.payload.additionalSeats;
    },
    setAdditionalPassengerName: (state, action) => {
      state.locations.additionalPassengerDetails[0].passengerName =
        action.payload;
    },
    setAdditionalPassengerContactNo: (state, action) => {
      state.locations.additionalPassengerDetails[0].passengerContactNo =
        action.payload;
    },
  },
});

export const {
  location,
  setNightChargeReducer,
  setMeetAndGreetReducer,
  setMeetGreetCostReducer,
  setAdditionalSeatReducer,
  setShortDescriptionReducer,
  setNoOfPassengerReducer,
  setNoOfBagsReducer,
  setTripOccasionReducer,
  setTripOccasionDetailsReducer,
  setNeedWheelChairReducer,
  setFightInformationReducer,
  setGratuityReducer,
  setCarryBagReducer,
  setCheckedBagReducer,
  setDiscountReducer,
  setReferalCodeReducer,
  setWalletAmountReducer,
  setMultiCityFlightInfoReducer,
  setMultiCityShortDescriptionReducer,
  setMulticityMeetAndGreetReducer,
  setMultiCityGratuityReducer,
  setMultiCityCarSeatReducer,
  setAdditionalPassengerName,
  setAdditionalPassengerContactNo,
} = locationSlice.actions;

export default locationSlice.reducer;
