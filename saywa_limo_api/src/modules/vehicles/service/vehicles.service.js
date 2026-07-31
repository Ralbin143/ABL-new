/**
 * Vehicles service — data operations via repository.
 * Request handlers live in controller (moved from legacy Vehicles.js).
 */
const repo = require("../repository/vehicles.repository");

module.exports = {
  repository: repo,
  list: (filter = {}) => repo.find(filter),
  getById: (id) => repo.findById(id),
  create: (data) => repo.create(data),
  updateById: (id, data) => repo.updateById(id, data),
  // Full HTTP handlers still on controller during migration
  handlers: () => require("../controller/vehicles.controller"),
};
