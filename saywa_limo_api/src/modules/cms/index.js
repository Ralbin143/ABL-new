/**
 * CMS module — groups packages, tax, hero, and app settings for migration.
 */
module.exports = {
  service: require("./service/cms.service"),
  repository: require("./repository/cms.repository"),
  legacyRoutes: () => ({
    packages: require("../../../routes/Packages"),
    tax: require("../../../routes/Tax"),
    hero: require("../../../routes/HeroSectionRoute"),
    appSettings: require("../../../routes/AppSettingsRoute"),
    homeService: require("../../../routes/HomeServiceRoute"),
    eventSettings: require("../../../routes/EventSettingsRoute"),
  }),
  // Named sub-domain accessors for discoverability
  packages: {
    service: () => require("./service/cms.service").packages,
    repository: () => require("./repository/cms.repository").Packages,
    legacyRoutes: () => require("../../../routes/Packages"),
  },
  tax: {
    repository: () => require("./repository/cms.repository").Tax,
    legacyRoutes: () => require("../../../routes/Tax"),
  },
  hero: {
    service: () => require("./service/cms.service").hero,
    repository: () => require("./repository/cms.repository").HeroSection,
    legacyRoutes: () => require("../../../routes/HeroSectionRoute"),
  },
  appSettings: {
    service: () => require("./service/cms.service").appSettings,
    repository: () => require("./repository/cms.repository").AppSettings,
    legacyRoutes: () => require("../../../routes/AppSettingsRoute"),
  },
};
