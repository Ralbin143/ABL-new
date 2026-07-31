import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import TaxDataProvider from "./TaxDataProvider";

const initialState = {
  taxData: [],
  isTaxLoading: false,
  isError: false,
  isTaxSuccess: false,
};

export const getTaxSliceItem = createAsyncThunk("get-tax", async (thunkapi) => {
  try {
    return TaxDataProvider.getTaxDataProvider();
  } catch (error) {
    return thunkapi.rejectWithValue(error);
  }
});

const taxSlice = createSlice({
  name: "tax",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getTaxSliceItem.pending, (state) => {
        state.isTaxLoading = true;
        state.isTaxSuccess = false;
        state.isError = false;
      })
      .addCase(getTaxSliceItem.fulfilled, (state, action) => {
        state.isTaxLoading = false;
        state.isTaxSuccess = true;
        state.isError = false;
        state.taxData = action.payload;
      })
      .addCase(getTaxSliceItem.rejected, (state) => {
        state.isTaxLoading = false;
        state.isTaxSuccess = false;
        state.isError = true;
      });
  },
});

export default taxSlice.reducer;
