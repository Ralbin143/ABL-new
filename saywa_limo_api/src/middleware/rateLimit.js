/**
 * Simple in-memory rate limiter (Redis-ready interface later).
 * Does not change response shapes — only returns 429 when exceeded.
 */
function createRateLimiter({ windowMs = 60_000, max = 60, keyFn } = {}) {
  const hits = new Map();

  function prune(now) {
    for (const [key, entry] of hits.entries()) {
      if (now - entry.start >= windowMs) hits.delete(key);
    }
  }

  return function rateLimiter(req, res, next) {
    const now = Date.now();
    if (hits.size > 10_000) prune(now);

    const key = (keyFn && keyFn(req)) || req.ip || req.headers["x-forwarded-for"] || "unknown";
    let entry = hits.get(key);
    if (!entry || now - entry.start >= windowMs) {
      entry = { start: now, count: 0 };
      hits.set(key, entry);
    }
    entry.count += 1;

    res.setHeader("X-RateLimit-Limit", String(max));
    res.setHeader("X-RateLimit-Remaining", String(Math.max(0, max - entry.count)));

    if (entry.count > max) {
      return res.status(429).json({
        ok: false,
        message: "Too many requests. Please try again later.",
        requestId: req.requestId,
      });
    }
    return next();
  };
}

module.exports = { createRateLimiter };
