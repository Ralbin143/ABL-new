const crypto = require("crypto");

function requestId(req, res, next) {
  const id =
    req.headers["x-request-id"] ||
    crypto.randomBytes(8).toString("hex");
  req.requestId = id;
  res.setHeader("x-request-id", id);
  next();
}

module.exports = requestId;
