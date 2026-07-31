const express = require("express");
const {
  searchFlights,
  trackFlight,
} = require("../controller/flights.controller");

const router = express.Router();

router.post("/search", searchFlights);
router.get("/search", searchFlights);
router.post("/track", trackFlight);
router.get("/track", trackFlight);

module.exports = router;
