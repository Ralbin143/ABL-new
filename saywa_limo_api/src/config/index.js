/**
 * Validated application configuration.
 * JWT_PRIVATE_KEY defaults to legacy "jwtPrivateKey" so existing tokens keep working.
 */
require("dotenv").config();

const config = {
  env: process.env.NODE_ENV || "development",
  port: Number(process.env.PORT) || 9007,
  databaseUrl: process.env.DATABASE_URL || "",
  appApiKey: process.env.APP_API_KEY || "",
  /** When true, require matching x-api-key header (default: off for compat) */
  enforceApiKey: process.env.ENFORCE_API_KEY === "true",
  jwtPrivateKey: process.env.JWT_PRIVATE_KEY || "jwtPrivateKey",
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || "60m",
  clientUrl: process.env.CLIENT_URL || "",
  homeClientUrl: process.env.HOME_CLIENT_URL || "",
  partnerPortalUrl:
    process.env.PARTNER_PORTAL_URL || process.env.CLIENT_URL || "",
  stripeKey: process.env.STRIPE_KEY || "",
  stripeWebhook: process.env.STRIPE_WEBHOOK || "",
  aviationStackKey:
    process.env.AVIATIONSTACK_ACCESS_KEY ||
    process.env.AVIATION_STACK_ACCESS_KEY ||
    "",
  cloudinary: {
    cloudName: process.env.CLOUD_NAME || "",
    apiKey: process.env.API_KEY || "",
    apiSecret: process.env.SECRET_KEY || "",
  },
  mail: {
    host: process.env.EMAIL_HOST_NAME || "",
    port: process.env.EMAIL_PORT || "",
    user: process.env.AUTH_EMAIL_USER || "",
    password: process.env.AUTH_EMAIL_PASSWORD || "",
    admin: process.env.ADMIN_MAIL || "",
    contact: process.env.CONTACT_EMAIL || "",
    noReply: process.env.NO_REPLY || "",
  },
  appName: process.env.APP_NAME || "Saywa Limo",
};

if (!config.databaseUrl && config.env === "production") {
  // Soft warning only — avoid crashing local/dev
  // eslint-disable-next-line no-console
  console.warn("[config] DATABASE_URL is not set");
}

module.exports = config;
