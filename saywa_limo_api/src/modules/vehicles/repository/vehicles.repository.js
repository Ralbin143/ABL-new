const Vehicles = require("../../../../models/Vehicles");

module.exports = {
  model: Vehicles,
  find: (...args) => Vehicles.find(...args),
  findOne: (...args) => Vehicles.findOne(...args),
  findById: (...args) => Vehicles.findById(...args),
  create: (data) => new Vehicles(data).save(),
  updateById: (id, data) => Vehicles.findByIdAndUpdate(id, data, { new: true }),
};
