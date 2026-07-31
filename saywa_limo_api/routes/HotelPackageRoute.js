const express = require("express");
const {
  updateHotelPackage,
  getHotelPackages,
  singleHotelPackage,
} = require("../controllers/hotel_package/HotelPackageController");
const {
  newHotelTrip,
} = require("../controllers/hotel_package/HotelPackageBookingController");

const router = express.Router();

router.post("/new", updateHotelPackage);
router.post("/", getHotelPackages);
router.post("/single", singleHotelPackage);
router.post("/update", updateHotelPackage);

router.post("/new-booking", newHotelTrip);
module.exports = router;
