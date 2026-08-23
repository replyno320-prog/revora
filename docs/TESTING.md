# TESTING STRATEGY

## Verification Checks
- Health check API: `GET /api/health`
- Auth flow: Login → Get user (`/api/auth/me`) → Logout
- Telemetry endpoints: `GET /api/v1/hotels`, `/kpis`, `/rooms`, `/forecast`, `/competitors`, `/bookings`, `/tasks`
- Dynamic Pricing endpoints: `POST /api/v1/hotels/:id/rooms/:roomId/apply-price`
- AI Che endpoint: `POST /api/ai/chat`
