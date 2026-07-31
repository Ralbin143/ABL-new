const express = require("express");
const {
  addOrModifyHotel,
  getHotelData,
  getSingleHotelData,
  addStaff,
  login,
  getSingleHotelHotelData,
  addHotelStaff,
  last5Trips,
  transactions,
  staffTrips,
  transferAmountToStaffs,
} = require("../controllers/hotels/HotelsController");
const {
  getUserList,
  getSingleUserList,
} = require("../controllers/hotels/HotelStaffController");
const {
  getTripReport,
  downloadReportToExcel,
} = require("../controllers/hotels/HotelTripReport");
const router = express.Router();

router.post("/add", addOrModifyHotel);
router.post("/", getHotelData);
router.post("/single-hotel", getSingleHotelData);
router.post("/single-hotel-data", getSingleHotelHotelData);
router.post("/add-staff", addStaff);
router.post("/hotel-staff-add", addHotelStaff);
router.post("/login", login);
router.post("/hotel-staff-list", getUserList);
router.post("/hotel-single-staff-list", getSingleUserList);
router.post("/hotel-staff-auth");
router.post("/last-5-trips", last5Trips);
router.post("/hotel-staff-transactions", transactions);
router.post("/hotel-staff-trips", staffTrips);
router.post("/transfer-amount", transferAmountToStaffs);

router.post("/reports", getTripReport);
router.post("/download-reports", downloadReportToExcel);

module.exports = router;
