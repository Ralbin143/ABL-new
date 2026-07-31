const jwt = require("jsonwebtoken");
const config = require("../src/config");

module.exports = (req, res, next) => {
  const token = req.header("x-auth-token");

  if (!token) {
    return res.status(401).send({
      ok: false,
      error: "Access denied. No token.",
    });
  }

  try {
    const decoded = jwt.verify(token, config.jwtPrivateKey);
    req.user = decoded;
  } catch (error) {
    return res.status(401).send({
      ok: false,
      error: "Token expired",
    });
  }

  next();
};
