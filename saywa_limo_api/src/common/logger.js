const config = require("../config");

const LEVELS = { error: 0, warn: 1, info: 2, debug: 3 };

const currentLevel =
  process.env.LOG_LEVEL ||
  (config.env === "production" ? "info" : "debug");

function shouldLog(level) {
  return (LEVELS[level] ?? 3) <= (LEVELS[currentLevel] ?? 3);
}

function format(level, message, meta) {
  const entry = {
    time: new Date().toISOString(),
    level,
    message,
    ...(meta && typeof meta === "object" ? meta : meta != null ? { meta } : {}),
  };
  return JSON.stringify(entry);
}

const logger = {
  error(message, meta) {
    if (shouldLog("error")) console.error(format("error", message, meta));
  },
  warn(message, meta) {
    if (shouldLog("warn")) console.warn(format("warn", message, meta));
  },
  info(message, meta) {
    if (shouldLog("info")) console.log(format("info", message, meta));
  },
  debug(message, meta) {
    if (shouldLog("debug")) console.log(format("debug", message, meta));
  },
};

module.exports = logger;
