# REVORA — Architecture Decision Log

## DEC-001: SQLite over PostgreSQL/MongoDB for MVP
- **Decision**: Use SQLite (better-sqlite3) for persistent storage
- **Why**: Zero infrastructure overhead, file-based, synchronous API (no connection pooling complexity), production-capable for single-server deployment. Matches the Express + TypeScript stack. Easy migration to PostgreSQL later via repository pattern abstraction.
- **Alternatives**: PostgreSQL (requires separate server), MongoDB (schema-less adds risk for structured revenue data), in-memory Maps (no persistence)
- **Impact**: All repositories use synchronous better-sqlite3 API. Database file stored at `./data/revora.db`.
- **Date**: 2026-08-24

## DEC-002: Bearer Token Sessions over JWT
- **Decision**: Keep the existing bearer token + server-side session store pattern (now backed by SQLite sessions table instead of in-memory Map)
- **Why**: The frontend already implements bearer token auth. JWTs would require refresh token infrastructure. Server-side sessions give instant revocation capability (critical for multi-tenant hotel data).
- **Alternatives**: JWT with refresh tokens, HttpOnly cookies
- **Impact**: Session tokens stored in SQLite `sessions` table. Auth middleware looks up token server-side.
- **Date**: 2026-08-24

## DEC-003: Preserve Existing API Paths for Auth & AI
- **Decision**: Keep `/api/auth/*` and `/api/ai/*` paths without `/v1/` prefix. New data APIs use `/api/v1/`.
- **Why**: Frontend already calls these exact paths. Breaking them would require coordinated frontend changes. New data APIs are new and can use versioned paths.
- **Alternatives**: Move everything to `/api/v1/` (requires frontend changes)
- **Impact**: Two API path patterns coexist: legacy (`/api/auth`, `/api/ai`) and new (`/api/v1/`).
- **Date**: 2026-08-24

## DEC-004: Layered Architecture (Routes → Controllers → Services → Repositories)
- **Decision**: Implement strict separation of concerns with 4 layers
- **Why**: Each layer has a single responsibility. Services contain business logic, repositories handle DB access. Testable, maintainable, and standard for Express backends.
- **Alternatives**: Direct route handlers (current monolithic approach), 2-layer (routes + services)
- **Impact**: More files but clearer boundaries. Each module has 5 files: model, repository, service, controller, routes.
- **Date**: 2026-08-24

## DEC-005: Seed Data from Frontend Mock Data
- **Decision**: Seed the SQLite database with the same data currently in `src/data/mockData.ts` to ensure frontend compatibility
- **Why**: The frontend expects specific hotel names, IDs, room types, and data structures. Seeding identical data ensures zero regression during migration.
- **Alternatives**: Generate new data (breaks frontend expectations), require manual data entry
- **Impact**: Database seed script mirrors mockData.ts exactly.
- **Date**: 2026-08-24

## DEC-006: PBKDF2 Password Hashing (Existing Choice Preserved)
- **Decision**: Keep PBKDF2 with SHA-512 for password hashing as already implemented
- **Why**: Already implemented and working in the existing server.ts. PBKDF2 is NIST-approved and sufficient for the MVP. Argon2/bcrypt would require additional native dependencies.
- **Alternatives**: bcrypt, Argon2id
- **Impact**: No change to existing password hashing. Increase iterations from 1000 to 100000 for production strength.
- **Date**: 2026-08-24
