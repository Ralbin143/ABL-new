const express = require("express");
const router = express.Router();
const {
  cancelTrip,
  tripCount,
  getClientData,
  newTripPayment,
  lastFiveTrips,
  updatePaymentInfo,
  downloadInvoice,
  downloadAdminReoprt,
  unAssignedTripsDriver,
  updateTripDate,
  getTripsCount,
  updateTripStatus,
  updateTripDriverStatus,
  sendInvoiceToClient,
  sendPaymentLinkController,
  rejectTrip,
} = require("../controllers/trips/Trips");
const { deleteUser } = require("../controllers/customers/Customers");
const { getAllTrips } = require("../controllers/trips/AdminTripsController");
const {
  getSingleTrips,
  getUserTrips,
  updateDriver,
  updateTrips,
  updateAdditionalInfo,
  updateFlightInfo,
} = require("../controllers/trips/AdminSingleTripsController");
const { newAdminTrip } = require("../controllers/trips/NewAdminTripController");
const {
  AdminDashboardItems,
} = require("../controllers/trips/AdminDashboardItemsController");

router.post("/delete-user", deleteUser);
router.post("/un-assigned-trips-driver", unAssignedTripsDriver);

// ================[ NEW ROUTES ]================
router.post("/update-payment", updatePaymentInfo);
router.get("/trips-count", getTripsCount);
router.post("/trip-count", tripCount);
router.post("/new_trip", newTripPayment);
router.post("/get_all_trips", getAllTrips);
router.post("/get_single_trips", getSingleTrips);
router.post("/get_trip", getUserTrips);
router.post("/update_driver", updateDriver);
router.post("/update-trips", updateTrips);
router.post("/download-invoice", downloadInvoice);
router.post("/update-trip-date", updateTripDate);
router.post("/download-report", downloadAdminReoprt);
router.post("/new_admin_trips", newAdminTrip);
router.post("/update-status", updateTripStatus);
router.post("/update-driver", updateTripDriverStatus);
router.post("/sent-invoice", sendInvoiceToClient);
router.post("/send-payment-link", sendPaymentLinkController);
router.post("/cancel-trip", cancelTrip);
router.post("/reject-trip", rejectTrip);
router.get("/last-five-trips", lastFiveTrips);
router.post("/get_client_trips", getClientData);

router.post("/dashboard-items", AdminDashboardItems);

router.post("/update-additional-info", updateAdditionalInfo);
router.post("/update-flight-info", updateFlightInfo);
module.exports = router;
