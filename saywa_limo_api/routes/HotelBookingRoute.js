const express = require("express");
const {
  newHotelBooking,
  getAllBookings,
} = require("../controllers/hotel_booking/HotelBookingController");
const router = express.Router();

router.post("/new", newHotelBooking);
router.post("/", getAllBookings);

module.exports = router;
