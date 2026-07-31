// Dashboard aggregates trip/customer data; no dedicated dashboard mongoose model.
const Trips = require("../../../../models/Trips");
const Customers = require("../../../../models/Customers");
const Vehicles = require("../../../../models/Vehicles");

module.exports = {
  Trips,
  Customers,
  Vehicles,
};
