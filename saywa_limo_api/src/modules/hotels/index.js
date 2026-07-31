module.exports = {
  service: require("./service/hotels.service"),
  repository: require("./repository/hotels.repository"),
  legacyRoutes: () => ({
    hotels: require("../../../routes/HotelsRoute"),
    hotelStaff: require("../../../routes/HotelStaffRoute"),
    hotelPackage: require("../../../routes/HotelPackageRoute"),
    hotelBooking: require("../../../routes/HotelBookingRoute"),
  }),
};
