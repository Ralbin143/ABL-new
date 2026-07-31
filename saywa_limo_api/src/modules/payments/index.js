module.exports = {
  service: require("./service/payments.service"),
  repository: require("./repository/payments.repository"),
  legacyRoutes: () => require("../../../routes/Payments"),
};
