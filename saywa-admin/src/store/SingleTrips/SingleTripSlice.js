import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import SingleTripDataProvider from "./SingleTripDataProvider";

const initialState = {
  tripData: [],
  isLoading: false,
  isDateModifyLoading: false,
  isError: false,
  isSuccess: false,
  isStatusLoading: false,
};

export const getSingleTripDataSliceItem = createAsyncThunk(
  "get-single-trip",
  async (data, thunkApi) => {
    try {
      return await SingleTripDataProvider.getSingleTripDataProvider(data);
    } catch (error) {
      return thunkApi.rejectWithValue(error);
    }
  }
);

export const updateSingleTripDateDataSliceItem = createAsyncThunk(
  "update-single-trip-date",
  async (data, thunkApi) => {
    try {
      return await SingleTripDataProvider.updateMainBookingDate(data);
    } catch (error) {
      return thunkApi.rejectWithValue(error);
    }
  }
);

export const updateSingleTripStatusDataSliceItem = createAsyncThunk(
  "update-single-trip-status",
  async (data, thunkApi) => {
    try {
      return await SingleTripDataProvider.updateBookingItemStatus(data);
    } catch (error) {
      return thunkApi.rejectWithValue(error);
    }
  }
);

export const updateSingleTripDriverDataSliceItem = createAsyncThunk(
  "update-single-trip-driver",
  async (data, thunkApi) => {
    try {
      return await SingleTripDataProvider.updateBookingItemDriver(data);
    } catch (error) {
      return thunkApi.rejectWithValue(error);
    }
  }
);

export const updateSingleTripAdditionalInfoSliceItem = createAsyncThunk(
  "update-additional-info-single-trip",
  async (data, thunkApi) => {
    try {
      return await SingleTripDataProvider.updateTripItemAdditionalInfo(data);
    } catch (error) {
      return thunkApi.rejectWithValue(error);
    }
  }
);
export const updateSingleTripFlightInfoSliceItem = createAsyncThunk(
  "update-flight-info-single-trip",
  async (data, thunkApi) => {
    try {
      return await SingleTripDataProvider.updateTripItemFlightInfo(data);
    } catch (error) {
      return thunkApi.rejectWithValue(error);
    }
  }
);

const SingleTripSlice = createSlice({
  name: "single-trip",
  initialState,
  reducers: {},
  extraReducers: (builders) => {
    builders
      .addCase(getSingleTripDataSliceItem.pending, (state) => {
        state.isLoading = true;
        state.isError = false;
        state.isSuccess = false;
      })
      .addCase(getSingleTripDataSliceItem.rejected, (state) => {
        state.isLoading = false;
        state.isError = true;
        state.isSuccess = false;
      })
      .addCase(getSingleTripDataSliceItem.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isError = false;
        state.isSuccess = true;
        state.tripData = action.payload;
      })
      .addCase(updateSingleTripDateDataSliceItem.pending, (state) => {
        state.isLoading = false;
        state.isStatusLoading = true;
        state.isError = false;
        state.isSuccess = false;
      })
      .addCase(updateSingleTripDateDataSliceItem.rejected, (state) => {
        state.isLoading = false;
        state.isError = true;
        state.isSuccess = false;
      })
      .addCase(updateSingleTripDateDataSliceItem.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isError = false;
        state.isSuccess = true;
        state.isStatusLoading = false;
        state.tripData = action.payload;
      })
      .addCase(updateSingleTripStatusDataSliceItem.pending, (state) => {
        state.isLoading = false;
        state.isStatusLoading = true;
        state.isError = false;
        state.isSuccess = false;
      })
      .addCase(updateSingleTripStatusDataSliceItem.rejected, (state) => {
        state.isLoading = false;
        state.isError = true;
        state.isSuccess = false;
      })
      .addCase(
        updateSingleTripStatusDataSliceItem.fulfilled,
        (state, action) => {
          state.isLoading = false;
          state.isStatusLoading = false;
          state.isError = false;
          state.isSuccess = true;
          state.tripData = action.payload;
        }
      )
      .addCase(updateSingleTripDriverDataSliceItem.pending, (state) => {
        state.isLoading = false;
        state.isStatusLoading = true;
        state.isError = false;
        state.isSuccess = false;
      })
      .addCase(updateSingleTripDriverDataSliceItem.rejected, (state) => {
        state.isLoading = false;
        state.isError = true;
        state.isSuccess = false;
      })
      .addCase(
        updateSingleTripDriverDataSliceItem.fulfilled,
        (state, action) => {
          state.isLoading = false;
          state.isStatusLoading = false;
          state.isError = false;
          state.isSuccess = true;
          state.tripData = action.payload;
        }
      )
      .addCase(updateSingleTripAdditionalInfoSliceItem.pending, (state) => {
        state.isLoading = false;
        state.isStatusLoading = true;
        state.isError = false;
        state.isSuccess = false;
      })
      .addCase(updateSingleTripAdditionalInfoSliceItem.rejected, (state) => {
        state.isLoading = false;
        state.isError = true;
        state.isSuccess = false;
      })
      .addCase(
        updateSingleTripAdditionalInfoSliceItem.fulfilled,
        (state, action) => {
          state.isLoading = false;
          state.isStatusLoading = false;
          state.isError = false;
          state.isSuccess = true;
          state.tripData = action.payload;
        }
      )
      .addCase(updateSingleTripFlightInfoSliceItem.pending, (state) => {
        state.isLoading = false;
        state.isStatusLoading = true;
        state.isError = false;
        state.isSuccess = false;
      })
      .addCase(updateSingleTripFlightInfoSliceItem.rejected, (state) => {
        state.isLoading = false;
        state.isError = true;
        state.isSuccess = false;
      })
      .addCase(
        updateSingleTripFlightInfoSliceItem.fulfilled,
        (state, action) => {
          state.isLoading = false;
          state.isStatusLoading = false;
          state.isError = false;
          state.isSuccess = true;
          state.tripData = action.payload;
        }
      );
  },
});

export default SingleTripSlice.reducer;
