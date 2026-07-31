module.exports = {
  service: require("./service/partners.service"),
  repository: require("./repository/partners.repository"),
  companiesController: require("./controller/companies.controller"),
  portalController: require("./controller/portal.controller"),
  legacyRoutes: () => ({
    companies: require("../../../routes/CompaniesRoute"),
    portal: require("../../../routes/CompanyPortalRoute"),
  }),
};
