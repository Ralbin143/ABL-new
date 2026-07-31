import { configureStore } from "@reduxjs/toolkit";
import tripReducer from "../store/Trips/TripSlice";
import vehicleReducer from "../store/Vehicles/VehicleSlice";
import customerReducer from "../store/Customers/CustomerSlice";
import placesReducer from "../store/Places/Places";
import waypointReducer from "../store/WaypointSlice";
import userReducer from "../store/Users/UserSlice";
import toastReducer from "./toast";
import menuStateReducer from "./SideMenu/SideMenuState";
import packageReducer from "./Packages/PackageSlice";
import taxReducer from "./Tax/TaxSlice";
import heroSectionReducer from "./HeroSection/HeroSectionSlice";
import homeServiceReducer from "./home_service/HomeServiceSlice";
import singleTripReducer from "./SingleTrips/SingleTripSlice";
import hotelReducer from "./Hotel/HotelSlice";
import hotelBookingReducer from "./hotel_booking/HotelBookingSlice";
import hotelTripDataReducer from "./HotelTripData/HotelTripData";
import EventSettingsReducer from "./EventSettings/EventSettingsSlice";
import appReducer from "./appSlice";
import urlReducer from "./Urls/UrlsSlice";
import DashboardReducer from "./Dashboard/DashboardSlice";

export const store = configureStore({
  reducer: {
    trips: tripReducer,
    vehicle: vehicleReducer,
    customer: customerReducer,
    places: placesReducer,
    waypoints: waypointReducer,
    users: userReducer,
    toast: toastReducer,
    menuState: menuStateReducer,
    packages: packageReducer,
    tax: taxReducer,
    heroSection: heroSectionReducer,
    homeService: homeServiceReducer,
    singleTrip: singleTripReducer,
    hotels: hotelReducer,
    hotelBooking: hotelBookingReducer,
    hotelTripData: hotelTripDataReducer,
    eventSettings: EventSettingsReducer,
    app: appReducer,
    urls: urlReducer,
    dashboard: DashboardReducer,
  },
});
