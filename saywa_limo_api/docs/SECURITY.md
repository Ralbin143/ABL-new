# Security improvements (Phase 1–9)

## Done
- Expanded `.gitignore` for secrets and credential JSON files
- JWT secret read from `JWT_PRIVATE_KEY` (default preserves legacy `jwtPrivateKey`)
- Optional API key gate via `ENFORCE_API_KEY=true`
- Helmet moved before routes; CORS headers centralized
- Request IDs on all responses
- Rate limiting on login + flights endpoints
- Global error handler (no stack leak on 500 in production path)
- Admin axios token via request interceptor (no stale module-load token)
- Auth middleware rejects missing tokens explicitly

## Still recommended (ops)
- Rotate any secrets that were previously committed
- Remove `GET /api/create_admin_user` from production
- Enable `ENFORCE_API_KEY` after confirming all clients send the key
- Wire RBAC (`src/middleware/rbac.js`) onto admin mutation routes gradually
- Move refresh-token store from memory to Redis/DB before enabling refresh flow
