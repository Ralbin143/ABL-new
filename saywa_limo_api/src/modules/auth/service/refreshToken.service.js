/**
 * Refresh-token helpers (Phase 9 additive — not wired into login yet).
 * Access tokens remain the existing JWT in x-auth-token.
 */
const jwt = require("jsonwebtoken");
const crypto = require("crypto");
const config = require("../../../config");

// In-memory store for local/dev; replace with Redis/DB in production
const refreshStore = new Map();

function issueAccessToken(payload, expiresIn = config.jwtExpiresIn) {
  return jwt.sign(payload, config.jwtPrivateKey, { expiresIn });
}

function issueRefreshToken(userKey) {
  const token = crypto.randomBytes(40).toString("hex");
  refreshStore.set(token, {
    userKey,
    createdAt: Date.now(),
    expiresAt: Date.now() + 7 * 24 * 60 * 60 * 1000,
  });
  return token;
}

function rotateRefreshToken(oldToken, userKey) {
  if (oldToken) refreshStore.delete(oldToken);
  return issueRefreshToken(userKey);
}

function revokeRefreshToken(token) {
  refreshStore.delete(token);
}

function verifyRefreshToken(token) {
  const entry = refreshStore.get(token);
  if (!entry) return null;
  if (Date.now() > entry.expiresAt) {
    refreshStore.delete(token);
    return null;
  }
  return entry;
}

module.exports = {
  issueAccessToken,
  issueRefreshToken,
  rotateRefreshToken,
  revokeRefreshToken,
  verifyRefreshToken,
};
