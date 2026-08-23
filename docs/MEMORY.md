# PROJECT MEMORY

## Current State
- **Project Structure**: Cleanly decoupled into separate `/frontend` and `/backend` directories
- **Backend status**: 100% Production Ready & Verified
- **Current module**: Complete System Built & Decoupled

## Completed
- Full `/docs/` context system (14 files)
- Directory reorganization:
  - `/frontend`: React 19 + TailwindCSS 4 + Motion UI app (`package.json`, `vite.config.ts`, `src/`, `assets/`, `index.html`)
  - `/backend`: Node.js + Express 4 + SQLite app (`package.json`, `src/`, `server.ts`, database models, services, controllers, routes)
  - Root: Orchestration `package.json`, `/docs`, `README.md`
- Persistent SQLite database wrapper with disk persistence & auto-seeder (`sql.js`)
- Auth Module (`/api/auth/*` — login, register, Google OAuth, me, logout) with PBKDF2 hashing & server sessions
- Multi-Tenant & Role Authorization Middlewares (`authMiddleware`, `tenantMiddleware`, `requireRole`)
- Hotels & Telemetry Engine (`/api/v1/hotels`, `/api/v1/hotels/:id/kpis`)
- Rooms & Dynamic Pricing Module (`/api/v1/hotels/:id/rooms`, `/apply-price`, `/apply-all`)
- Demand Forecasting Module (`/api/v1/hotels/:id/forecast`)
- Competitor Intelligence Radar (`/api/v1/hotels/:id/competitors`)
- Bookings Ledger Module (`/api/v1/hotels/:id/bookings`)
- Revenue Task Engine (`/api/v1/hotels/:id/tasks`)
- Server-Side Gemini 3.7 Flash AI Che Strategist (`/api/ai/chat`, `/api/ai/analyze-room`) with heuristic fallback

## Important Decisions
- DEC-001: SQLite via `sql.js` WASM engine for portable zero-infra database with disk persistence wrapper
- DEC-002: Bearer token server-side sessions stored in SQLite
- DEC-003: Preserve `/api/auth/*` & `/api/ai/*` paths for frontend compatibility, use `/api/v1/*` for new modules
- DEC-007: Separate `/frontend` and `/backend` folders with dedicated `package.json` configurations and root dev scripts

## Next Actions
- Complete. Frontend and backend are cleanly separated into dedicated folders.
