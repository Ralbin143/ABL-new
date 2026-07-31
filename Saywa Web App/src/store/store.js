import { configureStore } from "@reduxjs/toolkit";
import { baseApi } from "@/shared/api/baseApi";

// Ensure feature API endpoints are injected
import "@/features/booking/api";
import "@/features/auth/api/customerApi";

import locationReducer from "@/features/booking/model/placesSlice";
import vehicleReducer from "./vehicles/VehicleSlice";
import singleVehicleReducer from "./vehicles/SingleVehicleSlice";
import SelectedVehicleReducer from "@/features/booking/model/selectedVehicleSlice";
import WaypointReducer from "@/features/booking/model/waypointSlice";
import orderReducer from "./orders/OrderSlice";
import authRefreshReducer from "@/features/auth/model/authStateSlice";
import customerReducer from "./customers/CustomerSlice";
import activeStepReducer from "@/features/booking/model/stepperSlice";
import singleOrderReducer from "./orders/SingleOrderSlice";
import packageReducer from "./Packages/PackageSlice";
import taxReducer from "./tax/TaxSlice";
import appSettingsRedcer from "./appSettings/AppSettingsSlice";
import returnReducer from "@/features/booking/model/returnTripSlice";
import bookingFormReducer from "@/features/booking/model/bookingFormInfoSlice";

export const store = configureStore({
  reducer: {
    [baseApi.reducerPath]: baseApi.reducer,
    locations: locationReducer,
    vehicles: vehicleReducer,
    selectedVehicle: SelectedVehicleReducer,
    singleVehicle: singleVehicleReducer,
    waypoints: WaypointReducer,
    orders: orderReducer,
    authRefresh: authRefreshReducer,
    customer: customerReducer,
    activeStep: activeStepReducer,
    singleOrder: singleOrderReducer,
    package: packageReducer,
    tax: taxReducer,
    appSettings: appSettingsRedcer,
    returnData: returnReducer,
    bookingData: bookingFormReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(baseApi.middleware),
});
