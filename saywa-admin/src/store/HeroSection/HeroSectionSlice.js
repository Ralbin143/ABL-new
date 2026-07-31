import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import heroSectionDataProvider from "./HeroSectionDataProvider";

const initialState = {
  heroSectionList: [],
  isLoading: false,
  isError: false,
  isSuccess: false,
};

export const GET_HERO_SECTION_SLICE_ITEM = createAsyncThunk(
  "get_hero_section",
  async (thunkApi) => {
    try {
      return await heroSectionDataProvider.getHeroSection();
    } catch (error) {
      return thunkApi.rejectWithValue(error);
    }
  }
);

export const UPDATE_HERO_SECTION_SLICE_ITEM = createAsyncThunk(
  "update_hero_section",
  async (data, thunkApi) => {
    try {
      return await heroSectionDataProvider.updateHeroSection(data);
    } catch (error) {
      return thunkApi.rejectWithValue(error);
    }
  }
);

export const heroSectionSlice = createSlice({
  name: "Hero-Section",
  initialState,
  reducers: {},
  extraReducers: (builders) => {
    builders
      .addCase(GET_HERO_SECTION_SLICE_ITEM.pending, (state) => {
        state.isLoading = true;
        state.isError = false;
        state.isSuccess = false;
      })
      .addCase(GET_HERO_SECTION_SLICE_ITEM.rejected, (state) => {
        state.isLoading = false;
        state.isError = true;
        state.isSuccess = false;
      })
      .addCase(GET_HERO_SECTION_SLICE_ITEM.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isError = false;
        state.isSuccess = true;
        state.heroSectionList = action.payload;
      })
      .addCase(UPDATE_HERO_SECTION_SLICE_ITEM.pending, (state) => {
        state.isLoading = true;
        state.isError = false;
        state.isSuccess = false;
      })
      .addCase(UPDATE_HERO_SECTION_SLICE_ITEM.rejected, (state) => {
        state.isLoading = false;
        state.isError = true;
        state.isSuccess = false;
      })
      .addCase(UPDATE_HERO_SECTION_SLICE_ITEM.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isError = false;
        state.isSuccess = true;
        state.heroSectionList = action.payload;
      });
  },
});

export default heroSectionSlice.reducer;
