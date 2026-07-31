import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import TaxDataProvider from "./TaxDataProvider";

const initialState = {
  taxData: [],
  isLoading: false,
  isError: false,
  isSuccess: false,
};

export const getTaxSliceItem = createAsyncThunk("get-tax", async (thunkapi) => {
  try {
    return TaxDataProvider.getTaxDataProvider();
  } catch (error) {
    return thunkapi.rejectWithValue(error);
  }
});

export const updateTaxSliceItem = createAsyncThunk(
  "update-tax",
  async (data, thunkapi) => {
    try {
      return TaxDataProvider.updateTaxDataProvider(data);
    } catch (error) {
      return thunkapi.rejectWithValue(error);
    }
  }
);

const taxSlice = createSlice({
  name: "tax",
  initialState,
  reducers: {},
  extraReducers: (builder) =>
    builder
      .addCase(getTaxSliceItem.pending, (state) => {
        state.isLoading = true;
        state.isSuccess = false;
        state.isError = false;
      })
      .addCase(getTaxSliceItem.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isSuccess = true;
        state.isError = false;
        state.taxData = action.payload;
      })
      .addCase(getTaxSliceItem.rejected, (state) => {
        state.isLoading = false;
        state.isSuccess = false;
        state.isError = true;
      })
      .addCase(updateTaxSliceItem.pending, (state) => {
        state.isLoading = true;
        state.isSuccess = false;
        state.isError = false;
      })
      .addCase(updateTaxSliceItem.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isSuccess = true;
        state.isError = false;
        state.taxData = action.payload;
      })
      .addCase(updateTaxSliceItem.rejected, (state) => {
        state.isLoading = false;
        state.isSuccess = false;
        state.isError = true;
      }),
});

export const {} = taxSlice.actions;
export default taxSlice.reducer;
