const config = require("../config");

/**
 * Optional API key gate. Off by default (ENFORCE_API_KEY !== "true").
 */
function apiKeyGate(req, res, next) {
  if (!config.enforceApiKey) return next();
  if (req.method === "OPTIONS") return next();

  const key = req.header("x-api-key");
  if (!key || key !== config.appApiKey) {
    return res.status(401).json({ ok: false, error: "Access Denied" });
  }
  return next();
}

module.exports = apiKeyGate;
