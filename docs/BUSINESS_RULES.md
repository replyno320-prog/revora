# BUSINESS RULES SPECIFICATION

| Rule ID | Statement | Enforced At | Implementation |
|:---|:---|:---|:---|
| **BR-001** | Multi-tenant Data Scoping: Users can only query and mutate data belonging to their authenticated property (`hotelId`). | Middleware / Repositories | `tenantMiddleware` forces `req.tenantId` from session. Repositories append `WHERE hotel_id = ?`. |
| **BR-002** | Advisory Rate Changes: Rate adjustments calculated by the AI engine require explicit human approval via single or bulk apply actions. | Service Layer | `roomService.applySingleRoomPrice()` & `applyAllPrices()` require explicit POST requests. |
| **BR-003** | Role Permissions: Only `owner`, `revenue_manager`, and `admin` roles can apply pricing changes. `hotel_manager` has read-only access to rates. | Middleware | `requireRole('owner', 'revenue_manager', 'admin')` on `/apply-price` endpoints. |
| **BR-004** | Rate Guardrails: AI recommended rates cannot drop below room base price floor or exceed 2.5x ceiling cap. | Pricing Engine | `Math.max(basePrice * 0.85, Math.min(recommendedPrice, basePrice * 2.5))` |
| **BR-005** | Grounded AI Reasoning: AI Che strategist responses must ground advice on actual property KPIs and local market events. Never fabricate numbers. | AI Service | System prompt instructs Gemini 3.7 Flash with exact injected hotel telemetry context. |
