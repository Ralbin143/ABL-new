const express = require("express");
const {
  createCompany,
  listCompanies,
  getCompany,
  updateCompany,
  createPortalUser,
  resetPortalPassword,
  togglePortalUserStatus,
  getCompanyTrips,
  markInvoicePaid,
} = require("../controllers/companies/CompaniesController");

const router = express.Router();

router.post("/create", createCompany);
router.post("/list", listCompanies);
router.post("/get", getCompany);
router.post("/update", updateCompany);
router.post("/portal-user/create", createPortalUser);
router.post("/portal-user/reset-password", resetPortalPassword);
router.post("/portal-user/toggle-status", togglePortalUserStatus);
router.post("/trips", getCompanyTrips);
router.post("/mark-invoice-paid", markInvoicePaid);

module.exports = router;
