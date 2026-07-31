const Companies = require("../../../../models/Companies");
const CompanyUsers = require("../../../../models/CompanyUsers");
const CompanyEmployees = require("../../../../models/CompanyEmployees");

module.exports = {
  Companies,
  CompanyUsers,
  CompanyEmployees,
  findCompany: (...args) => Companies.find(...args),
  findCompanyById: (...args) => Companies.findById(...args),
  findCompanyUser: (...args) => CompanyUsers.find(...args),
  findCompanyEmployee: (...args) => CompanyEmployees.find(...args),
};
