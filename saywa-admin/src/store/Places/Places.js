import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  locations: {
    meetGreet: "No",
    meetGreetCost: 0,
    multicityData: [],
  },
};

export const locationSlice = createSlice({
  name: "locations",
  initialState,
  reducers: {
    location: (state, action) => {
      state.locations = action.payload;
    },
    setMainTripMeetAndGreet: (state, action) => {
      state.locations.meetGreet = action.payload;
    },
    setMeetGreetCost: (state, action) => {
      state.locations.meetGreetCost = action.payload;
    },
    setMultiCityMeetAndGreet: (state, action) => {
      const index = action.payload.index;
      const data = action.payload.data;
      // Ensure multicityData exists
      if (!state.locations.multicityData) {
        state.locations.multicityData = [];
      }

      state.locations.multicityData[index] = {
        ...state.locations.multicityData[index],
        meetAndGreet: data,
      };
    },
    setMulticityGratuityPrecentage: (state, action) => {
      const index = action.payload.index;
      const data = action.payload.data;
      if (!state.locations.multicityData) {
        state.locations.multicityData = [];
      }

      state.locations.multicityData[index] = {
        ...state.locations.multicityData[index],
        gratuity: data,
      };
    },
    setMultiCityFlightInfo: (state, action) => {
      const index = action.payload.index;
      const data = action.payload.data;
      if (!state.locations.multicityData) {
        state.locations.multicityData = [];
      }
      state.locations.multicityData[index] = {
        ...state.locations.multicityData[index],
        flightInformation: data,
      };
    },
    setMultiCityAdditionalInfo: (state, action) => {
      const index = action.payload.index;
      const data = action.payload.data;
      if (!state.locations.multicityData) {
        state.locations.multicityData = [];
      }
      state.locations.multicityData[index] = {
        ...state.locations.multicityData[index],
        shortDescription: data,
      };
    },

    setMultiCityBaseRate: (state, action) => {
      const index = action.payload.index;
      const data = action.payload.data;
      if (!state.locations.multicityData) {
        state.locations.multicityData = [];
      }
      state.locations.multicityData[index] = {
        ...state.locations.multicityData[index],
        baseRate: data,
      };
    },
    setMultiCityCarSeatsRate: (state, action) => {
      const index = action.payload.index;
      const data = action.payload.data;
      if (!state.locations.multicityData) {
        state.locations.multicityData = [];
      }
      state.locations.multicityData[index] = {
        ...state.locations.multicityData[index],
        additionalSeats: data,
      };
    },
  },
});

export const {
  location,
  setMainTripMeetAndGreet,
  setMeetGreetCost,
  setMultiCityMeetAndGreet,
  setMulticityGratuityPrecentage,
  setMultiCityFlightInfo,
  setMultiCityAdditionalInfo,
  setMultiCityBaseRate,
  setMultiCityCarSeatsRate,
} = locationSlice.actions;

export default locationSlice.reducer;
