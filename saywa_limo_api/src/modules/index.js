/**
 * Domain module registry — thin scaffolding over existing models/controllers/routes.
 * Existing controller files are not modified; modules re-export for migration.
 */
module.exports = {
  auth: require("./auth"),
  users: require("./users"),
  vehicles: require("./vehicles"),
  customers: require("./customers"),
  trips: require("./trips"),
  payments: require("./payments"),
  partners: require("./partners"),
  flights: require("./flights"),
  hotels: require("./hotels"),
  notifications: require("./notifications"),
  dashboard: require("./dashboard"),
  cms: require("./cms"),
};
