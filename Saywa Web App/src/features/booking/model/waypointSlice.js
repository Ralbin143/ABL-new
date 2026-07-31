import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  wayPoints: [],
};

export const waypointsSlice = createSlice({
  name: "waypoints",
  initialState,
  reducers: {
    wayPoints: (state, action) => {
      state.wayPoints = action.payload;
    },
    resetWayPoints: (state, action) => {
      state.wayPoints = [];
    },
  },
});

export const { wayPoints, resetWayPoints } = waypointsSlice.actions;

export default waypointsSlice.reducer;
