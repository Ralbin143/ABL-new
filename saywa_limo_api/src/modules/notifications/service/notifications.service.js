// No dedicated notifications controller — handlers live in routes/Notifications.js.
// Thin repository-backed helpers for migration discoverability.
const notificationsRepository = require("../repository/notifications.repository");

module.exports = {
  list: (filter = {}) => notificationsRepository.find(filter),
  listNew: () =>
    notificationsRepository.find({ notificationStatus: "New" }),
  repository: notificationsRepository,
};
