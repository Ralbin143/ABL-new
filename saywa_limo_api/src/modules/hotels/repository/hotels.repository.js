const HotelStaffs = require("../../../../models/HotelStaffs");
const HotelStaffActivities = require("../../../../models/HotelStaffActivities");
const HotelService = require("../../../../models/HotelService");
const HotelPackage = require("../../../../models/HotelPackage");
const HotelBooking = require("../../../../models/HotelBooking");

module.exports = {
  HotelStaffs,
  HotelStaffActivities,
  HotelService,
  HotelPackage,
  HotelBooking,
  findStaff: (...args) => HotelStaffs.find(...args),
  findPackage: (...args) => HotelPackage.find(...args),
  findBooking: (...args) => HotelBooking.find(...args),
};
