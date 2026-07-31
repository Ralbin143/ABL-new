// Available hotel-related controllers — thin requires (no business-logic rewrite).
module.exports = {
  HotelsController: require("../../../../controllers/hotels/HotelsController"),
  HotelStaffController: require("../../../../controllers/hotels/HotelStaffController"),
  HotelStaffTripData: require("../../../../controllers/hotels/HotelStaffTripData"),
  HotelStaffWalletController: require("../../../../controllers/hotels/HotelStaffWalletController"),
  HotelStaffAccountStripe: require("../../../../controllers/hotels/HotelStaffAccountStripe"),
  HotelTripReport: require("../../../../controllers/hotels/HotelTripReport"),
  UpdateHotelStaffAccountProfie: require("../../../../controllers/hotels/UpdateHotelStaffAccountProfie"),
  HotelPackageController: require("../../../../controllers/hotel_package/HotelPackageController"),
  HotelPackageBookingController: require("../../../../controllers/hotel_package/HotelPackageBookingController"),
  HotelBookingController: require("../../../../controllers/hotel_booking/HotelBookingController"),
};
