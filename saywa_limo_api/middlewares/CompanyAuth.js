const jwt = require("jsonwebtoken");
const CompanyUsers = require("../models/CompanyUsers");
const Companies = require("../models/Companies");
const config = require("../src/config");

module.exports = async (req, res, next) => {
  const token = req.header("x-auth-token");

  if (!token) {
    return res.status(401).json({ ok: false, error: "Access denied. No token." });
  }

  try {
    const decoded = jwt.verify(token, config.jwtPrivateKey);

    if (decoded.type !== "company") {
      return res.status(401).json({ ok: false, error: "Invalid partner token." });
    }

    const companyUser = await CompanyUsers.findById(decoded.id);
    if (!companyUser || companyUser.status !== "Active") {
      return res.status(401).json({ ok: false, error: "User inactive or not found." });
    }

    const company = await Companies.findById(decoded.companyId);
    if (!company || company.status !== "Active") {
      return res.status(401).json({ ok: false, error: "Partner inactive or not found." });
    }

    req.companyId = company._id;
    req.companyUserId = companyUser._id;
    req.companyUser = companyUser;
    req.company = company;
    next();
  } catch (error) {
    return res.status(401).json({ ok: false, error: "Token expired or invalid." });
  }
};
