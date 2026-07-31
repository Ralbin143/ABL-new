/**
 * Additive RBAC stub (Phase 9).
 * Not enforced on legacy routes yet — wire gradually.
 */
function requireRoles(...roles) {
  return (req, res, next) => {
    const role = req.user?.role || req.companyUser?.role;
    if (!roles.length) return next();
    if (!role || !roles.includes(role)) {
      return res.status(403).json({
        ok: false,
        message: "Forbidden",
        requestId: req.requestId,
      });
    }
    return next();
  };
}

function requirePermissions(...permissions) {
  return (req, res, next) => {
    const granted = req.user?.permissions || req.companyUser?.permissions || [];
    if (!permissions.length) return next();
    const ok = permissions.every((p) => granted.includes(p));
    if (!ok) {
      return res.status(403).json({
        ok: false,
        message: "Missing permission",
        requestId: req.requestId,
      });
    }
    return next();
  };
}

module.exports = { requireRoles, requirePermissions };
