module.exports = {
  service: require("./service/notifications.service"),
  repository: require("./repository/notifications.repository"),
  legacyRoutes: () => require("../../../routes/Notifications"),
};
