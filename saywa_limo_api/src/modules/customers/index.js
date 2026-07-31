module.exports = {
  service: require("./service/customers.service"),
  repository: require("./repository/customers.repository"),
  // Full HTTP handlers still in legacy controller (restored); module re-exports for discoverability
  controller: require("./controller/customers.controller"),
  legacyRoutes: () => require("../../../routes/Customers"),
};
