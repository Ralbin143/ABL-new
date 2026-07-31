# Enterprise restructuring — Phase 1 notes

## Secrets
- Do not commit `.env`, Firebase admin JSON, Google OAuth client secrets, or `token.json`.
- Rotate any keys that were previously committed to git history.
- Set `JWT_PRIVATE_KEY` to the same value used historically (`jwtPrivateKey`) until a controlled rotation.

## API key gate
- `ENFORCE_API_KEY=true` requires `x-api-key` on requests.
- Default is `false` for compatibility with existing clients.

## Logging
- Structured logs via `src/common/logger.js` (JSON lines).
- Prefer `logger.info/error` over `console.log` in new/touched code.
