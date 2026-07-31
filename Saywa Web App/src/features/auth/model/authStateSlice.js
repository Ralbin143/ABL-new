import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  authRefreshs: false,
  containerType: "login",
  authFormTitle: "Sign in",
};

export const authRefreshSlice = createSlice({
  name: "authRefresh",
  initialState,
  reducers: {
    authRefresh: (state, action) => {
      state.authRefreshs = action.payload;
    },
    setAuthModalContainerType: (state, action) => {
      state.containerType = action.payload;
    },
    setAuthFormTitle: (state, action) => {
      state.authFormTitle = action.payload;
    },
  },
});

export const { authRefresh, setAuthModalContainerType, setAuthFormTitle } =
  authRefreshSlice.actions;

export default authRefreshSlice.reducer;
