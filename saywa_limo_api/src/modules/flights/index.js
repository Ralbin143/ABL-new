module.exports = {
  routes: require("./routes/flights.routes"),
  controller: require("./controller/flights.controller"),
  service: require("./service/flights.service"),
  repository: require("./repository/flights.repository"),
  legacyRoutes: () => require("../../../routes/FlightsRoute"),
};
