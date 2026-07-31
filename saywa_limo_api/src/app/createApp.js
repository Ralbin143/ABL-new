const fs = require("fs");
const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const config = require("../config");
const logger = require("../common/logger");
const requestId = require("../middleware/requestId");
const apiKeyGate = require("../middleware/apiKeyGate");
const {
  notFoundHandler,
  errorHandler,
} = require("../middleware/errorHandler");
const { unauthorizedPage } = require("../../unauthorized");
const morganConfiguration = require("../../middlewares/morgan");
const { mountApiRoutes } = require("./routes");
const { openApiJsonHandler, openApiUiHandler } = require("./openapi");
const { createRateLimiter } = require("../middleware/rateLimit");

function createApp() {
  const app = express();

  const uploadFolder = "./public";
  if (!fs.existsSync(uploadFolder)) {
    fs.mkdirSync(uploadFolder);
  }

  app.use(helmet({
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'self'"],
        styleSrc: ["'self'", "'unsafe-inline'", "maxcdn.bootstrapcdn.com", "unpkg.com"],
        scriptSrc: ["'self'", "'unsafe-inline'", "unpkg.com"],
        imgSrc: ["'self'", "data:", "https:"],
      },
    },
  }));

  app.use(cors());
  app.use(requestId);
  app.use(morganConfiguration());
  app.use(express.static("public"));

  app.use(function (req, res, next) {
    res.setHeader("Access-Control-Allow-Origin", "*");
    res.setHeader(
      "Access-Control-Allow-Methods",
      "GET, POST, OPTIONS, PUT, PATCH, DELETE",
    );
    res.setHeader(
      "Access-Control-Allow-Headers",
      "X-Requested-With,content-type,x-api-key,x-auth-token,Authorization,x-request-id",
    );
    res.setHeader("Access-Control-Allow-Credentials", true);
    next();
  });

  app.use(apiKeyGate);

  app.use(
    express.json({
      limit: "5mb",
      verify: (req, res, buf) => {
        req.rawBody = buf.toString();
      },
    }),
  );
  app.use(express.urlencoded({ extended: true }));

  // Rate limits on auth + flights (strict compat — only 429 when abused)
  const authLimiter = createRateLimiter({ windowMs: 60_000, max: 30 });
  const flightsLimiter = createRateLimiter({ windowMs: 60_000, max: 40 });
  app.use("/api/login", authLimiter);
  app.use("/api/v1/login", authLimiter);
  app.use("/api/partner-portal/login", authLimiter);
  app.use("/api/v1/partner-portal/login", authLimiter);
  app.use("/api/company-portal/login", authLimiter);
  app.use("/api/flights", flightsLimiter);
  app.use("/api/v1/flights", flightsLimiter);

  app.get("/api/docs/openapi.json", openApiJsonHandler);
  app.get("/api/docs", openApiUiHandler);
  app.get("/api/v1/docs/openapi.json", openApiJsonHandler);
  app.get("/api/v1/docs", openApiUiHandler);

  mountApiRoutes(app);

  const TEST_INVOICE = require("../../TestInvoice.js");
  app.use("/test-invoice", TEST_INVOICE);

  app.use(notFoundHandler);

  app.use((req, res) => {
    res.set("Content-Type", "text/html");
    res.status(401).send(unauthorizedPage());
  });

  app.use(errorHandler);

  logger.info("Express app created", { env: config.env });
  return app;
}

module.exports = { createApp };
