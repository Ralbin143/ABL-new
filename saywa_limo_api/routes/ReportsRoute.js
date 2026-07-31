const express = require("express");
const {
  generateCostReport,
} = require("../controllers/reports/CostReportController");
const router = express.Router();

router.post("/trip-cost-report", generateCostReport);

module.exports = router;
