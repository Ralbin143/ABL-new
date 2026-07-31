const Customers = require("../../../../models/Customers");

module.exports = {
  model: Customers,
  find: (...args) => Customers.find(...args),
  findOne: (...args) => Customers.findOne(...args),
  findById: (...args) => Customers.findById(...args),
  create: (data) => new Customers(data).save(),
  updateById: (id, data) =>
    Customers.findByIdAndUpdate(id, data, { new: true }),
};
