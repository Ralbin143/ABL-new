/**
 * Customers service — repository wrappers + legacy handlers.
 */
const repo = require("../repository/customers.repository");

module.exports = {
  repository: repo,
  list: (filter) => repo.find(filter),
  getById: (id) => repo.findById(id),
  create: (data) => repo.create(data),
  updateById: (id, data) => repo.updateById(id, data),
  handlers: () => require("../../../../controllers/customers/Customers"),
};
