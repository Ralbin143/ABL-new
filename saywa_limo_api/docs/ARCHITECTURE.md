# Architecture (current)

## Status

Enterprise layering is **partially implemented**. Compatibility with `/api/*` and existing JWT auth is preserved.

### Done (real, not just barrels)

| Area | Location |
|------|----------|
| App bootstrap | `src/server.js` ← `app.js` |
| Config / logger / AppError / requestId / rate limit / errors | `src/config`, `src/common`, `src/middleware` |
| Infrastructure adapters | `src/infrastructure/{stripe,cloudinary,aviationstack,mail}` |
| **Flights** Clean Architecture | thin controller → service (no `req`/`res`) → AviationStack infra |
| **Payments webhook** | logic in `src/modules/payments/service`; thin `routes/Payments.js` |
| **Vehicles / Partners** | controllers relocated under `src/modules/*/controller`; legacy files re-export |
| Auth module | `src/modules/auth` with service + repository |
| `/api/v1` aliases | dual-mount same routers |
| OpenAPI | `/api/docs` |
| Indexes | `src/database/indexes.js` on connect |

### Frontends

| App | Status |
|-----|--------|
| Partner Portal | Feature folders; BookRide split into hook + components; pages use `apiClient` |
| Admin | Feature barrels + Partners pages moved; TripPassenger split (~736 lines + hook/sections); Partners use `apiClient` |
| Web App | Vite + CRA fallback; feature re-exports; ProtectedRoute on profile/rides |

### Still incomplete (honest backlog)

1. **Customers / Trips / OldTrips** — still live under `controllers/`; module folders re-export only (physical move deferred until repo has VCS).
2. Controllers that still touch Express (`req`/`res`) in vehicles/partners — next step is return-value services.
3. Repositories not yet the sole Mongo boundary for trips/customers.
4. Web App dual `sessionStorage` + Redux and CRA dual-path.
5. Shared monorepo design-system package.
6. Full `console.log` → logger sweep; husky/lint-staged.

## Request path (target)

```
Route → Thin Controller → Service → Repository → Mongo
                 ↘ Infrastructure (Stripe, mail, flights, …)
```

## Running

```bash
cd saywa_limo_api && npm run dev
# docs: http://localhost:9007/api/docs
```
