/**
 * Mounts all public API routes. Paths are unchanged for compatibility.
 * Phase 9 can dual-mount the same routers under /api/v1.
 */
function mountApiRoutes(app) {
  const login = require("../../routes/Login");
  const users = require("../../routes/Users");
  const vehicles = require("../../routes/Vehicles");
  const trips = require("../../routes/Trips");
  const customers = require("../../routes/Customers");
  const payments = require("../../routes/Payments");
  const notifications = require("../../routes/Notifications");
  const uploadRouter = require("../../routes/Upload");
  const referal = require("../../routes/NewReferal");
  const PACKAGES = require("../../routes/Packages");
  const TAX = require("../../routes/Tax");
  const HERO_SECTION = require("../../routes/HeroSectionRoute.js");
  const HOME_SERVICE = require("../../routes/HomeServiceRoute.js");
  const APP_SETTINGS_ROUTE = require("../../routes/AppSettingsRoute.js");
  const SEND_INVOICE = require("../../routes/SendInvoiceRoute.js");
  const HOTEL_ROUTE = require("../../routes/HotelsRoute.js");
  const HOTEL_PACKAGE_ROUTE = require("../../routes/HotelPackageRoute.js");
  const HOTEL_STAFF_ROUTE = require("../../routes/HotelStaffRoute.js");
  const HOTEL_BOOKING_ROUTE = require("../../routes/HotelBookingRoute.js");
  const EVENT_SETTINGS_ROUTE = require("../../routes/EventSettingsRoute.js");
  const URLS_ROUTE = require("../../routes/UrlsRoute.js");
  const DASHBOARD_ROUTE = require("../../routes/DashboardRoute.js");
  const REPORTS_ROUTE = require("../../routes/ReportsRoute.js");
  const COMPANIES_ROUTE = require("../../routes/CompaniesRoute.js");
  const COMPANY_PORTAL_ROUTE = require("../../routes/CompanyPortalRoute.js");
  const FLIGHTS_ROUTE = require("../../routes/FlightsRoute.js");
  const UPLOAD_ROUTE = require("../../routes/file/FileUploadRoute.js");

  app.use("/api", login);
  app.use("/api/users", users);
  app.use("/api/vehicles", vehicles);
  app.use("/api/trip", trips);
  app.use("/api/customers", customers);
  app.use("/api/payments", payments);
  app.use("/api/notifications", notifications);
  app.use("/api/upload", uploadRouter);
  app.use("/api/referal", referal);
  app.use("/api/packages", PACKAGES);
  app.use("/api/tax", TAX);
  app.use("/api/hero_section", HERO_SECTION);
  app.use("/api/home_service", HOME_SERVICE);
  app.use("/api/app-settings", APP_SETTINGS_ROUTE);
  app.use("/api/send-invoice", SEND_INVOICE);
  app.use("/api/hotel", HOTEL_ROUTE);
  app.use("/api/hotel-package", HOTEL_PACKAGE_ROUTE);
  app.use("/api/hotel-staffs", HOTEL_STAFF_ROUTE);
  app.use("/api/hotel-booking", HOTEL_BOOKING_ROUTE);
  app.use("/api/event-settings", EVENT_SETTINGS_ROUTE);
  app.use("/api/urls", URLS_ROUTE);
  app.use("/api/dashboard", DASHBOARD_ROUTE);
  app.use("/api/reports", REPORTS_ROUTE);
  app.use("/api/partners", COMPANIES_ROUTE);
  app.use("/api/companies", COMPANIES_ROUTE);
  app.use("/api/company-portal", COMPANY_PORTAL_ROUTE);
  app.use("/api/partner-portal", COMPANY_PORTAL_ROUTE);
  app.use("/api/flights", FLIGHTS_ROUTE);
  app.use("/api/uploads", UPLOAD_ROUTE);

  // Additive v1 aliases (Phase 9) — same handlers, no contract change
  app.use("/api/v1", login);
  app.use("/api/v1/users", users);
  app.use("/api/v1/vehicles", vehicles);
  app.use("/api/v1/trip", trips);
  app.use("/api/v1/customers", customers);
  app.use("/api/v1/payments", payments);
  app.use("/api/v1/notifications", notifications);
  app.use("/api/v1/upload", uploadRouter);
  app.use("/api/v1/referal", referal);
  app.use("/api/v1/packages", PACKAGES);
  app.use("/api/v1/tax", TAX);
  app.use("/api/v1/hero_section", HERO_SECTION);
  app.use("/api/v1/home_service", HOME_SERVICE);
  app.use("/api/v1/app-settings", APP_SETTINGS_ROUTE);
  app.use("/api/v1/send-invoice", SEND_INVOICE);
  app.use("/api/v1/hotel", HOTEL_ROUTE);
  app.use("/api/v1/hotel-package", HOTEL_PACKAGE_ROUTE);
  app.use("/api/v1/hotel-staffs", HOTEL_STAFF_ROUTE);
  app.use("/api/v1/hotel-booking", HOTEL_BOOKING_ROUTE);
  app.use("/api/v1/event-settings", EVENT_SETTINGS_ROUTE);
  app.use("/api/v1/urls", URLS_ROUTE);
  app.use("/api/v1/dashboard", DASHBOARD_ROUTE);
  app.use("/api/v1/reports", REPORTS_ROUTE);
  app.use("/api/v1/partners", COMPANIES_ROUTE);
  app.use("/api/v1/companies", COMPANIES_ROUTE);
  app.use("/api/v1/company-portal", COMPANY_PORTAL_ROUTE);
  app.use("/api/v1/partner-portal", COMPANY_PORTAL_ROUTE);
  app.use("/api/v1/flights", FLIGHTS_ROUTE);
  app.use("/api/v1/uploads", UPLOAD_ROUTE);
}

module.exports = { mountApiRoutes };
