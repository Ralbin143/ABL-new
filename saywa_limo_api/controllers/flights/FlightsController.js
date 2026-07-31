const controller = require("../../src/modules/flights/controller/flights.controller");
const service = require("../../src/modules/flights/service/flights.service");

module.exports = {
  searchFlights: controller.searchFlights,
  trackFlight: controller.trackFlight,
  formatFlightLabel: service.formatFlightLabel,
  extractFlightIata: service.extractFlightIata,
};
