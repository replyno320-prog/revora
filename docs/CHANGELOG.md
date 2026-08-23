# CHANGELOG

## [2026-08-24] - Full Backend Implementation Master Release

### Added
- Complete AI context system in `/docs/` (`CONTEXT.md`, `REQUIREMENTS.md`, `ARCHITECTURE.md`, `API_CONTRACT.md`, `DATABASE.md`, `DECISIONS.md`, `BUSINESS_RULES.md`, `SECURITY.md`, `ERROR_HANDLING.md`, `VALIDATION.md`, `TESTING.md`, `DEPLOYMENT.md`, `CHANGELOG.md`, `TODO.md`, `MEMORY.md`).
- Layered Express + TypeScript backend modular architecture (`backend/src/`).
- Persistent SQLite database wrapper via `sql.js` with auto-migration and telemetry seeder (`backend/src/config/database.ts`, `schema.ts`).
- Secure Authentication & Session management module (`/api/auth/*` login, register, Google OAuth, me, logout).
- Executive Telemetry & KPI Engine (`/api/v1/hotels`, `/api/v1/hotels/:id/kpis`).
- Rooms & Dynamic Pricing Engine (`/api/v1/hotels/:id/rooms`, `/apply-price`, `/apply-all`).
- Demand & Elasticity Forecast Module (`/api/v1/hotels/:id/forecast`).
- Competitor Intelligence Radar & Rate Parity Monitor (`/api/v1/hotels/:id/competitors`).
- Bookings Stream Module (`/api/v1/hotels/:id/bookings`).
- Revenue Task & Action Engine (`/api/v1/hotels/:id/tasks`).
- Server-Side Gemini 3.7 Flash AI Che Strategist with heuristic fallback (`/api/ai/chat`, `/api/ai/analyze-room`).
- Role-based authorization & multi-tenant isolation middlewares.

### Changed
- Monolithic `server.ts` refactored into a thin bootstrap entry point mounting `createApp()` and Vite middleware.
