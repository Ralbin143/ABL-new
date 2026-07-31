/**
 * Additive MongoDB indexes for hot collections.
 * Safe to call on startup — createIndex is idempotent.
 */
const logger = require("../common/logger");

async function ensureIndexes() {
  try {
    const Trips = require("../../models/Trips");
    const Customers = require("../../models/Customers");
    const Companies = require("../../models/Companies");
    const CompanyUsers = require("../../models/CompanyUsers");
    const CompanyEmployees = require("../../models/CompanyEmployees");
    const Users = require("../../models/Users");

    await Promise.all([
      Trips.collection.createIndex({ createdAt: -1 }).catch(() => {}),
      Trips.collection.createIndex({ companyId: 1, createdAt: -1 }).catch(() => {}),
      Trips.collection.createIndex({ customerId: 1 }).catch(() => {}),
      Trips.collection.createIndex({ tripStatus: 1, createdAt: -1 }).catch(() => {}),
      Trips.collection.createIndex({ paymentStatus: 1 }).catch(() => {}),
      Customers.collection.createIndex({ email: 1 }).catch(() => {}),
      Customers.collection.createIndex({ companyId: 1 }).catch(() => {}),
      Companies.collection.createIndex({ status: 1 }).catch(() => {}),
      Companies.collection.createIndex({ name: 1 }).catch(() => {}),
      CompanyUsers.collection.createIndex({ email: 1 }).catch(() => {}),
      CompanyUsers.collection.createIndex({ companyId: 1 }).catch(() => {}),
      CompanyEmployees.collection.createIndex({ companyId: 1 }).catch(() => {}),
      Users.collection.createIndex({ userName: 1 }, { unique: true }).catch(() => {}),
    ]);

    logger.info("MongoDB indexes ensured");
  } catch (error) {
    logger.warn("Index ensure skipped or partial", { error: String(error.message || error) });
  }
}

module.exports = { ensureIndexes };
