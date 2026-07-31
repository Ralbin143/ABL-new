import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import UrlService from "./UrlsService";

const initialState = {
  urlList: [],
  isLoading: false,
  isSuccess: false,
  isError: false,
  saveLoading: false,
};

export const GET_URLS_SLICE_ITEM = createAsyncThunk(
  "get-urls",
  async (thunkapi) => {
    try {
      return await UrlService.getAllUrls();
    } catch (error) {
      return thunkapi.rejectWithValue(error);
    }
  }
);
export const UPDATE_URLS_SLICE_ITEM = createAsyncThunk(
  "update-urls",
  async (data, thunkapi) => {
    try {
      return await UrlService.updateUrls(data);
    } catch (error) {
      return thunkapi.rejectWithValue(error);
    }
  }
);

export const URL_SLICE = createSlice({
  name: "urls",
  initialState,
  reducers: {},
  extraReducers: (builders) => {
    builders
      .addCase(GET_URLS_SLICE_ITEM.pending, (state) => {
        state.isLoading = true;
        state.isSuccess = false;
        state.isError = false;
      })
      .addCase(GET_URLS_SLICE_ITEM.rejected, (state) => {
        state.isLoading = false;
        state.isSuccess = false;
        state.isError = true;
      })
      .addCase(GET_URLS_SLICE_ITEM.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isError = false;
        state.isSuccess = true;
        state.urlList = action.payload;
      })
      .addCase(UPDATE_URLS_SLICE_ITEM.pending, (state) => {
        state.isLoading = true;
        state.isSuccess = false;
        state.isError = false;
        state.saveLoading = true;
      })
      .addCase(UPDATE_URLS_SLICE_ITEM.rejected, (state) => {
        state.isLoading = false;
        state.isSuccess = false;
        state.isError = true;
        state.saveLoading = false;
      })
      .addCase(UPDATE_URLS_SLICE_ITEM.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isError = false;
        state.isSuccess = true;
        state.saveLoading = false;
        state.urlList = action.payload;
      });
  },
});
export default URL_SLICE.reducer;
