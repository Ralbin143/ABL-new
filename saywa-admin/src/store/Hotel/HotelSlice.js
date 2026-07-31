import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import HotelService from "./HotelService";

const initialState = {
  id: "",
  drawerState: false,
  isLoading: false,
  isError: false,
  isSuccess: false,
  image: [],
  packageName: "",
  commission: 0,
  address: "",
  hotelList: [],
  allHotelList: [],
  discount: 0,
};

export const GET_HOTEL_SERVICE_SLICE_ITEM = createAsyncThunk(
  "get_hotel_service",
  async (data, thunkApi) => {
    try {
      return await HotelService.getHotels(data);
    } catch (error) {
      return thunkApi.rejectWithValue(error);
    }
  }
);

export const ADD_HOTEL_SERVICE_SLICE_ITEM = createAsyncThunk(
  "add_hotel_service",
  async (data, thunkApi) => {
    try {
      return await HotelService.addOrModifyHotel(data);
    } catch (error) {
      return thunkApi.rejectWithValue(error);
    }
  }
);

export const GET_SINGLE_HOTEL_SERVICE_SLICE_ITEM = createAsyncThunk(
  "get_single_hotel_service",
  async (data, thunkApi) => {
    try {
      return await HotelService.getSingleHotel(data);
    } catch (error) {
      return thunkApi.rejectWithValue(error);
    }
  }
);

export const ADD_STAFF_HOTEL_SERVICE_SLICE_ITEM = createAsyncThunk(
  "add_staff_hotel_service",
  async (data, thunkApi) => {
    try {
      return await HotelService.addSingleHotelStaff(data);
    } catch (error) {
      return thunkApi.rejectWithValue(error);
    }
  }
);

export const HotelSlice = createSlice({
  name: "hotel-service",
  initialState,
  reducers: {
    setHotelId: (state, aciton) => {
      state.id = aciton.payload;
    },
    setHotelDrawerState: (state, action) => {
      state.drawerState = action.payload;
    },
    setHotelPackageName: (state, action) => {
      state.packageName = action.payload;
    },
    setHotelCommission: (state, action) => {
      state.commission = action.payload;
    },
    setHotelAddress: (state, action) => {
      state.address = action.payload;
    },
    setHotelImage: (state, action) => {
      state.image = action.payload;
    },
    setHotelDiscount: (state, action) => {
      state.discount = action.payload;
    },
  },
  extraReducers: (builders) => {
    builders
      .addCase(ADD_HOTEL_SERVICE_SLICE_ITEM.pending, (state) => {
        state.isLoading = true;
        state.isError = false;
        state.isSuccess = false;
      })
      .addCase(ADD_HOTEL_SERVICE_SLICE_ITEM.rejected, (state) => {
        state.isLoading = false;
        state.isError = true;
        state.isSuccess = false;
      })
      .addCase(ADD_HOTEL_SERVICE_SLICE_ITEM.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isError = false;
        state.isSuccess = true;
        state.allHotelList = action.payload;
      })
      .addCase(GET_HOTEL_SERVICE_SLICE_ITEM.pending, (state) => {
        state.isLoading = true;
        state.isError = false;
        state.isSuccess = false;
      })
      .addCase(GET_HOTEL_SERVICE_SLICE_ITEM.rejected, (state) => {
        state.isLoading = false;
        state.isError = true;
        state.isSuccess = false;
      })
      .addCase(GET_HOTEL_SERVICE_SLICE_ITEM.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isError = false;
        state.isSuccess = true;
        state.allHotelList = action.payload;
      })
      .addCase(GET_SINGLE_HOTEL_SERVICE_SLICE_ITEM.pending, (state) => {
        state.isLoading = true;
        state.isError = false;
        state.isSuccess = false;
      })
      .addCase(GET_SINGLE_HOTEL_SERVICE_SLICE_ITEM.rejected, (state) => {
        state.isLoading = false;
        state.isError = true;
        state.isSuccess = false;
      })
      .addCase(
        GET_SINGLE_HOTEL_SERVICE_SLICE_ITEM.fulfilled,
        (state, action) => {
          state.isLoading = false;
          state.isError = false;
          state.isSuccess = true;
          state.hotelList = action.payload;
        }
      )
      .addCase(ADD_STAFF_HOTEL_SERVICE_SLICE_ITEM.pending, (state) => {
        state.isLoading = true;
        state.isError = false;
        state.isSuccess = false;
      })
      .addCase(ADD_STAFF_HOTEL_SERVICE_SLICE_ITEM.rejected, (state) => {
        state.isLoading = false;
        state.isError = true;
        state.isSuccess = false;
      })
      .addCase(
        ADD_STAFF_HOTEL_SERVICE_SLICE_ITEM.fulfilled,
        (state, action) => {
          state.isLoading = false;
          state.isError = false;
          state.isSuccess = true;
          state.hotelList = action.payload;
        }
      );
  },
});

export const {
  setHotelDrawerState,
  setHotelCommission,
  setHotelImage,
  setHotelPackageName,
  setHotelAddress,
  setHotelId,
  setHotelDiscount,
} = HotelSlice.actions;
export default HotelSlice.reducer;
