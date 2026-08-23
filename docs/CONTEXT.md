# REVORA — Project Context

## Project
- **Name**: REVORA
- **Purpose**: AI-Powered Smart Hotel Revenue Optimization SaaS
- **Tagline**: Maximize RevPAR with explainable AI pricing intelligence

## Target Users
- Hotel Owners (financial oversight, GOP, RevPAR growth)
- Revenue Managers (daily yield optimization, rate updates, comp-set tracking)
- Hotel/General Managers (occupancy, room availability, guest mix)
- Platform Administrators (multi-property, staff accounts, roles)

## Core Modules
1. Authentication & Session Manager
2. Executive Telemetry & KPI Engine
3. Room Inventory & Dynamic Pricing
4. Demand & Elasticity Forecasting
5. Competitor Intelligence Radar
6. Bookings & Channel Management
7. Customer Cohort Analytics
8. Automated Reporting Suite
9. Revenue Action & Task Manager
10. AI Che Revenue Strategist (Gemini 3.7 Flash)
11. Subscription & Demo Sandbox

## Technology Stack
- **Frontend**: React 19 + TailwindCSS 4 + Motion (Framer) + Lucide Icons
- **Backend**: Node.js + Express 4 + TypeScript
- **Database**: SQLite (better-sqlite3) — file-based, zero infra
- **AI**: Google GenAI SDK (@google/genai) — Gemini 3.7 Flash
- **Auth**: PBKDF2 password hashing + Bearer token sessions + Google OAuth
- **Build**: Vite 6 + esbuild + tsx

## Architecture
- Layered: Routes → Controllers → Services → Repositories → Models
- Multi-tenant: hotelId derived from session, never trusted from client
- API prefix: `/api/v1/` for new data endpoints; `/api/auth/` and `/api/ai/` preserved for frontend compatibility

## Current Phase
- MVP Production Backend Implementation
- Migrating from in-memory monolithic server.ts to modular SQLite-backed architecture

## Constraints
- Pilot market: Nashik hospitality cluster (Maharashtra, India)
- Default currency: INR (₹) with USD ($) toggle
- AI pricing is advisory (human-in-the-loop confirmation)
- No PMS auto-push in MVP (P2 roadmap)
