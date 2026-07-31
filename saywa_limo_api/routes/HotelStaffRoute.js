const express = require("express");
const {
  staffAuthentication,
  getUserData,
  updateUserData,
  dashboardItemsOfHotelStaff,
  searchStaffDetails,
} = require("../controllers/hotels/HotelStaffController");
const {
  getWalletDetails,
} = require("../controllers/hotels/HotelStaffWalletController");
const {
  addAccountInfo,
} = require("../controllers/hotels/HotelStaffAccountStripe");
const { getMyTrips } = require("../controllers/hotels/HotelStaffTripData");
const {
  updateHotelStaffAccountProfile,
  withdrawFunds,
} = require("../controllers/hotels/UpdateHotelStaffAccountProfie");
const router = express.Router();

router.post("/login", staffAuthentication);
router.post("/get-my-data", getUserData);
router.post("/update-my-data", updateUserData);
router.post("/dashboard-items", dashboardItemsOfHotelStaff);
router.post("/wallet", getWalletDetails);
router.post("/search", searchStaffDetails);

router.post("/update-account-info", addAccountInfo);
router.post("/my-trips", getMyTrips);

router.post("/update-strip-account", updateHotelStaffAccountProfile);
router.post("/withdraw-amount", withdrawFunds);

module.exports = router;
