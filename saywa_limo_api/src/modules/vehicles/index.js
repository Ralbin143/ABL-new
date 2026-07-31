module.exports = {
  service: require("./service/vehicles.service"),
  repository: require("./repository/vehicles.repository"),
  controller: require("./controller/vehicles.controller"),
  legacyRoutes: () => require("../../../routes/Vehicles"),
};
