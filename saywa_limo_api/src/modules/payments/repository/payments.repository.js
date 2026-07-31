const UnPaidTrips = require("../../../../models/UnPaidTrips");
const Trips = require("../../../../models/Trips");
const Referals = require("../../../../models/Referals");

module.exports = {
  UnPaidTrips,
  Trips,
  Referals,
  findUnPaid: (...args) => UnPaidTrips.find(...args),
  findUnPaidById: (...args) => UnPaidTrips.findById(...args),
};
