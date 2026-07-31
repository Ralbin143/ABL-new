module.exports = {
  service: require("./service/trips.service"),
  repository: require("./repository/trips.repository"),
  controller: require("./controller/trips.controller"),
  legacyRoutes: () => require("../../../routes/Trips"),
};
