// CMS domain controllers — thin requires grouped by area (no business-logic rewrite).
// Tax has no dedicated controller; handlers live in routes/Tax.js.
module.exports = {
  packages: require("../../../../controllers/packages/PackageController"),
  hero: require("../../../../admin_controllers/HeroSectionController"),
  homeService: require("../../../../admin_controllers/HomeServiceSectionController"),
  appSettings: require("../../../../controllers/app_settings/AppSettingsController"),
  eventSettings: require("../../../../controllers/event_settings/EventSettingsController"),
};
