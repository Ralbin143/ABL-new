const express = require("express");
const { DashboardData } = require("../admin_controllers/DashboardController");
const router = express.Router();

router.post("/", DashboardData);

module.exports = router;
