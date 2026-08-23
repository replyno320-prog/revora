# SYSTEM REQUIREMENTS

| ID | Description | Source | Priority | Backend Impact | Status |
|:---|:---|:---|:---|:---|:---|
| REQ-001 | User authentication with Email/Password & Google OAuth | PRD Sec 14 | P0 | Auth APIs (`/api/auth/*`), User model, PBKDF2 hashing, Session repository | In Progress |
| REQ-002 | Role-based access control (`owner`, `revenue_manager`, `hotel_manager`, `admin`) | PRD Sec 6, 14 | P0 | Auth middleware, Permission check in controllers | In Progress |
| REQ-003 | Executive Telemetry & KPI Engine | PRD Sec 15 | P0 | GET `/api/v1/hotels/:id/kpis`, Hotel repository, calculation logic | Pending |
| REQ-004 | Room Inventory & Dynamic Pricing Bento cards & bulk update | PRD Sec 18, 19 | P0 | GET `/api/v1/hotels/:id/rooms`, POST `/api/v1/hotels/:id/rooms/:roomId/apply-price`, POST `/api/v1/hotels/:id/rooms/apply-all` | Pending |
| REQ-005 | 7-Day & 14-Day Demand & Elasticity Forecasting | PRD Sec 20 | P0 | GET `/api/v1/hotels/:id/forecast`, Forecast repository | Pending |
| REQ-006 | Competitor Intelligence Radar & Rate Parity Monitor | PRD Sec 21 | P0 | GET `/api/v1/hotels/:id/competitors`, Competitor repository | Pending |
| REQ-007 | AI Che Revenue Strategist (Gemini 3.7 Flash) | PRD Sec 16, 30 | P0 | POST `/api/ai/chat`, POST `/api/ai/analyze-room`, AI Service | Pending |
| REQ-008 | Multi-Tenant Data Isolation by `hotelId` derived from session | PRD Sec 31 | P0 | Tenant middleware, all Repository queries scoped by tenant | Pending |
| REQ-009 | Bookings & Channel Management Stream | PRD Sec 17 | P1 | GET `/api/v1/hotels/:id/bookings`, Booking repository | Pending |
| REQ-010 | Revenue Task & Action Engine | PRD Sec 24 | P1 | GET/POST/PATCH `/api/v1/hotels/:id/tasks`, Task repository | Pending |
| REQ-011 | Customer Cohort Analytics | PRD Sec 22 | P1 | GET `/api/v1/hotels/:id/customers`, Customer service | Pending |
| REQ-012 | Reports & Export Engine | PRD Sec 23 | P1 | GET `/api/v1/hotels/:id/reports` | Pending |
