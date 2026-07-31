import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import EventService from "./EventSettingsService";

const initialState = {
  eventSettingsList: [],
  isLoading: false,
  isError: false,
  isSuccess: false,
};

export const GET_EVENT_SETTING_ITEM = createAsyncThunk(
  "get_event_settings",
  async (data, thunkApi) => {
    try {
      return await EventService.getEventSettings(data);
    } catch (error) {
      return thunkApi.rejectWithValue(error);
    }
  }
);
export const ADD_EVENT_SETTING_ITEM = createAsyncThunk(
  "add_event_settings",
  async (data, thunkApi) => {
    try {
      return await EventService.addEventSettings(data);
    } catch (error) {
      return thunkApi.rejectWithValue(error);
    }
  }
);

export const UPDATE_EVENT_SETTING_ITEM = createAsyncThunk(
  "update_event_settings",
  async (data, thunkApi) => {
    try {
      return await EventService.updateEventSettings(data);
    } catch (error) {
      return thunkApi.rejectWithValue(error);
    }
  }
);

export const EventSettingsSlice = createSlice({
  name: "event-settings",
  initialState,
  reducers: {},
  extraReducers: (builders) => {
    builders
      .addCase(GET_EVENT_SETTING_ITEM.pending, (state) => {
        state.isLoading = true;
        state.isError = false;
        state.isSuccess = false;
      })
      .addCase(GET_EVENT_SETTING_ITEM.rejected, (state) => {
        state.isLoading = false;
        state.isError = true;
        state.isSuccess = false;
      })
      .addCase(GET_EVENT_SETTING_ITEM.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isError = false;
        state.isSuccess = true;
        state.eventSettingsList = action.payload;
      })
      .addCase(ADD_EVENT_SETTING_ITEM.pending, (state) => {
        state.isLoading = true;
        state.isError = false;
        state.isSuccess = false;
      })
      .addCase(ADD_EVENT_SETTING_ITEM.rejected, (state) => {
        state.isLoading = false;
        state.isError = true;
        state.isSuccess = false;
      })
      .addCase(ADD_EVENT_SETTING_ITEM.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isError = false;
        state.isSuccess = true;
        state.eventSettingsList = action.payload;
      })
      .addCase(UPDATE_EVENT_SETTING_ITEM.pending, (state) => {
        state.isLoading = true;
        state.isError = false;
        state.isSuccess = false;
      })
      .addCase(UPDATE_EVENT_SETTING_ITEM.rejected, (state) => {
        state.isLoading = false;
        state.isError = true;
        state.isSuccess = false;
      })
      .addCase(UPDATE_EVENT_SETTING_ITEM.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isError = false;
        state.isSuccess = true;
        state.eventSettingsList = action.payload;
      });
  },
});

export default EventSettingsSlice.reducer;
