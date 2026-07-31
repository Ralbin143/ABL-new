module.exports = {
  service: require("./service/dashboard.service"),
  repository: require("./repository/dashboard.repository"),
  legacyRoutes: () => require("../../../routes/DashboardRoute"),
};
