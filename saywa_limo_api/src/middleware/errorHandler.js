const logger = require("../common/logger");
const AppError = require("../common/AppError");

function notFoundHandler(req, res, next) {
  if (req.path.startsWith("/api")) {
    return res.status(404).json({
      ok: false,
      message: `Route not found: ${req.method} ${req.originalUrl}`,
      requestId: req.requestId,
    });
  }
  next();
}

function errorHandler(err, req, res, next) {
  const status =
    err.statusCode ||
    err.status ||
    (err.name === "ValidationError" ? 422 : 500);

  logger.error(err.message || "Unhandled error", {
    requestId: req.requestId,
    path: req.originalUrl,
    method: req.method,
    stack: err.stack,
    details: err.details,
  });

  if (res.headersSent) {
    return next(err);
  }

  const payload = {
    ok: false,
    message: err.isOperational
      ? err.message
      : status >= 500
        ? "Internal server error"
        : err.message || "Request failed",
    requestId: req.requestId,
  };

  if (err.details) payload.details = err.details;
  if (err.errors) payload.errors = err.errors;

  // Preserve legacy shape when controllers already set message-only responses via AppError
  return res.status(status).json(payload);
}

function asyncHandler(fn) {
  return (req, res, next) => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
}

module.exports = {
  notFoundHandler,
  errorHandler,
  asyncHandler,
  AppError,
};
