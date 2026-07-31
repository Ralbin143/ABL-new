const repo = require("../repository/partners.repository");

module.exports = {
  repository: repo,
  companiesHandlers: () => require("../controller/companies.controller"),
  portalHandlers: () => require("../controller/portal.controller"),
};
