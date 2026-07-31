module.exports = {
  service: require("./service/users.service"),
  repository: require("./repository/users.repository"),
  // Legacy Users routes remain in routes/Users.js (inline handlers) —
  // re-exported here for discoverability during migration.
  legacyRoutes: () => require("../../../routes/Users"),
};
