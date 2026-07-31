const express = require("express");
const companyAuth = require("../middlewares/CompanyAuth");
const {
  companyLogin,
  getPortalMe,
  listEmployees,
  createEmployee,
  updateEmployee,
  getDashboard,
  listTrips,
  getTrip,
  cancelTrip,
  getBilling,
  markBillingPaid,
  createBillingCheckout,
  listVehicles,
  listBookingMeta,
  createCompanyTrip,
} = require("../controllers/companies/CompanyPortalController");

const router = express.Router();

router.post("/login", companyLogin);

router.post("/me", companyAuth, getPortalMe);
router.post("/dashboard", companyAuth, getDashboard);

router.post("/employees/list", companyAuth, listEmployees);
router.post("/employees/create", companyAuth, createEmployee);
router.post("/employees/update", companyAuth, updateEmployee);

router.post("/trips/list", companyAuth, listTrips);
router.post("/trips/get", companyAuth, getTrip);
router.post("/trips/create", companyAuth, createCompanyTrip);
router.post("/trips/cancel", companyAuth, cancelTrip);

router.post("/billing", companyAuth, getBilling);
router.post("/billing/mark-paid", companyAuth, markBillingPaid);
router.post("/billing/checkout", companyAuth, createBillingCheckout);
router.post("/vehicles", companyAuth, listVehicles);
router.post("/booking-meta", companyAuth, listBookingMeta);

module.exports = router;
