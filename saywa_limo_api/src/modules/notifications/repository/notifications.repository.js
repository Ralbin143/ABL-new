const Notifications = require("../../../../models/Notifications");

module.exports = {
  model: Notifications,
  find: (...args) => Notifications.find(...args),
  findOne: (...args) => Notifications.findOne(...args),
  findById: (...args) => Notifications.findById(...args),
  create: (data) => new Notifications(data).save(),
  updateById: (id, data) =>
    Notifications.findByIdAndUpdate(id, data, { new: true }),
};
