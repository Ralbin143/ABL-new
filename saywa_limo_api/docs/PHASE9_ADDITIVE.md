# Phase 9 — Additive enterprise roadmap

These capabilities are **scaffolded but not required** for current clients.

## `/api/v1`
All legacy `/api/*` routers are dual-mounted under `/api/v1/*` with identical handlers.

## Refresh tokens
Helpers live in `src/modules/auth/service/refreshToken.service.js`.
Opt-in: issue refresh alongside access on login, add `POST /api/auth/refresh`, rotate/revoke.

## RBAC
`src/middleware/rbac.js` provides `requireRoles` / `requirePermissions`.
Attach per-route after Auth middleware when role claims exist on JWT.

## TypeScript
Introduce `jsconfig.json` / gradual `allowJs` TS per module; do not big-bang convert.

## React Query / RTK Query
Adopt for new server-state features after feature folders stabilize; keep existing RTK thunks until migrated.

## Redis
Rate limiter and refresh store are in-memory; swap adapters when Redis is available.
