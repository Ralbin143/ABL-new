const Trips = require("../../../../models/Trips");
const UnPaidTrips = require("../../../../models/UnPaidTrips");

// OldTrips also registers mongoose model name "trips" — do not require it
// alongside Trips or Mongoose throws OverwriteModelError. Access via
// controllers/trips/OldTrips when needed.

module.exports = {
  Trips,
  UnPaidTrips,
  find: (...args) => Trips.find(...args),
  findOne: (...args) => Trips.findOne(...args),
  findById: (...args) => Trips.findById(...args),
  create: (data) => new Trips(data).save(),
  updateById: (id, data) => Trips.findByIdAndUpdate(id, data, { new: true }),
};
