export interface PRDSection {
  id: string;
  number: number;
  title: string;
  category: 'Core Vision & Context' | 'User & Scope' | 'Product Modules' | 'Architecture & Engineering' | 'Roadmap & Governance';
  summary: string;
  contentMarkdown: string;
}

export const PRD_SECTIONS: PRDSection[] = [
  {
    id: 'sec-1',
    number: 1,
    title: 'Document Control',
    category: 'Core Vision & Context',
    summary: 'Version control, document metadata, authorship, approval matrix, and distribution log.',
    contentMarkdown: `### Document Control & Version History

| Attribute | Details |
| :--- | :--- |
| **Product Name** | **REVORA** |
| **Product Tagline** | *AI-Powered Smart Hotel Revenue Optimization* |
| **Document Version** | 1.0.0 (Production Master Release) |
| **Classification** | Confidential / Enterprise SaaS Specification |
| **Author** | Senior Principal Product Architect & Hospitality Technology Lead |
| **Target Market** | Hotels & Resorts (Initial deployment: Nashik Hospitality Cluster; Scalable nationwide) |
| **Created / Effective Date** | October 2026 |

#### Revision History
* **v1.0.0 (Current)**: Full technical and product requirements baselined, tenant isolation boundaries codified, backend API contract finalized, and Gemini-powered AI Revenue Strategist architecture specified.`
  },
  {
    id: 'sec-2',
    number: 2,
    title: 'Executive Summary',
    category: 'Core Vision & Context',
    summary: 'High-level business summary of REVORA and its revenue optimization mission for hotels.',
    contentMarkdown: `### Executive Summary

Hotels frequently make pricing and revenue decisions using fragmented spreadsheets, delayed historical reports, and human intuition. In seasonal, weekend-compression, and pilgrimage/festival markets (such as the pilot **Nashik hospitality cluster**), this reactive approach results in significant revenue leakage—either selling out too cheaply during peak compression or pricing out corporate and leisure demand during off-peak windows.

**REVORA** solves this by establishing a real-time, AI-driven centralized Revenue Intelligence Workspace. By unifying PMS booking pace, room inventory elasticity, competitor comp-set telemetry, and localized event drivers into a high-performance machine learning model, REVORA delivers actionable price recommendations that boost **RevPAR** (Revenue Per Available Room) by an estimated **8% to 18%** while cutting manual revenue auditing time from hours to seconds.`
  },
  {
    id: 'sec-3',
    number: 3,
    title: 'Product Vision',
    category: 'Core Vision & Context',
    summary: 'Core product philosophy, architectural pipeline, and long-term trajectory.',
    contentMarkdown: `### Product Vision

**The Fundamental Workflow:**
\`\`\`text
Hotel Data (PMS / Bookings / Rates)
         ↓
       REVORA
         ↓
AI + Analytics + Forecasting Pipeline
         ↓
Explainable Revenue Insights
         ↓
Pricing / Inventory Decisions (Advisory & One-Click Apply)
         ↓
Maximized Hotel RevPAR & Bottom-Line GOP
\`\`\`

REVORA acts as the single source of truth for hospitality revenue management teams, bridging the gap between raw data collection and rapid pricing execution.`
  },
  {
    id: 'sec-4',
    number: 4,
    title: 'Product Overview',
    category: 'Core Vision & Context',
    summary: 'Core workspace modules, UI structure, and platform capabilities.',
    contentMarkdown: `### Product Overview & Ecosystem

REVORA delivers a modular, high-density dashboard built on a dark luxury glassmorphism design system (**Lumina Analytics / RevenueAI Elite**):
1. **Executive Telemetry Dashboard**: Live sync of Revenue, Occupancy, ADR, RevPAR, and market compression alerts.
2. **Rooms & Pricing (Revenue Ops)**: Bento-grid rate cards with real-time AI adjustments (+16%, +8%, +30%), competitor averages, and one-click execution.
3. **Demand Forecast**: 7-Day & 14-Day predictive timeline with confidence indices and local event drivers.
4. **Competitor Intelligence (Market Pulse)**: Comp-set pricing matrix, Price Positioning Indices (MPI, ARI, RGI), and OTA parity violation radar.
5. **Bookings Ledger**: Granular multi-channel transaction audit (Direct, MMT, Booking.com, Agoda, Corporate).
6. **Customer Cohort Analytics**: Segmentation of high-yield wine tourists, corporate travelers, and pilgrimage groups.
7. **Reports & Exports**: Automated printable PDF and CSV exports for board compliance.
8. **To-Do / Action Engine**: Priority queue of revenue-generating tasks with estimated financial upside.
9. **AI Che (AI Revenue Assistant)**: Gemini 3.7 Flash powered conversational strategist with context-aware revenue reasoning.
10. **Enterprise Security & Tenant Isolation**: Real password hashing, Google OAuth, and strict hotelId authorization barriers.`
  },
  {
    id: 'sec-5',
    number: 5,
    title: 'Problem Statement',
    category: 'Core Vision & Context',
    summary: 'The pain points of traditional hotel revenue management that REVORA eliminates.',
    contentMarkdown: `### The Problem Statement

1. **Delayed Rate Reactions**: Hotels discover demand spikes only after their low-tier inventory is already booked out at below-market rates.
2. **Spreadsheet Fatigue**: Revenue managers spend 3–4 hours daily compiling manual reports across multiple OTA extranets and PMS systems.
3. **Blind Competitor Tracking**: Manually checking competitor websites results in stale, error-prone data and undetected OTA parity violations.
4. **Unexplainable Black-Box Tools**: Legacy enterprise RMS solutions output cryptic numbers without human-understandable justification.
5. **Multi-Property Silos**: Owners managing multiple properties lack unified oversight and consolidated financial reporting.`
  },
  {
    id: 'sec-6',
    number: 6,
    title: 'Target Users',
    category: 'User & Scope',
    summary: 'Primary stakeholder roles within the hotel organization.',
    contentMarkdown: `### Target Users & Roles

* **Hotel Owner**: Focused on macroeconomic financial health, monthly GOP, RevPAR growth, ADR trends, and capital allocation.
* **Revenue Manager**: Power user conducting daily yield optimization, rate updates, competitor tracking, and demand elasticity modeling.
* **General Manager / Hotel Manager**: Focused on day-to-day occupancy, room availability, guest mix, and operational alignment.
* **Platform Administrator**: Manages multi-property tenants, staff accounts, role permissions, and subscription lifecycle.`
  },
  {
    id: 'sec-7',
    number: 7,
    title: 'User Personas',
    category: 'User & Scope',
    summary: 'Detailed persona archetypes representing real-world hospitality operators.',
    contentMarkdown: `### User Personas

#### 1. Rajesh Singhania (Owner, Boutique Vineyard Resort, Nashik)
* **Goal**: Maximize yield during weekend tourist rush from Mumbai/Pune while ensuring high mid-week corporate occupancy.
* **Frustration**: "I only find out we were underpriced after our suites are 100% booked at flat off-season rates."

#### 2. Priya Sharma (Revenue Manager, 85-Key Upscale Hotel)
* **Goal**: Optimize room rate distribution across 4 room types and prevent OTA parity violations on Agoda and MakeMyTrip.
* **Workflow**: Logs in at 8:00 AM, reviews AI price alerts, validates comp-set movements, and executes rate adjustments before 9:00 AM.`
  },
  {
    id: 'sec-8',
    number: 8,
    title: 'User Stories',
    category: 'User & Scope',
    summary: 'Agile user stories mapping user objectives to software behavior.',
    contentMarkdown: `### Core User Stories

* **US-01**: *As a Revenue Manager*, I want to view AI-recommended room rates alongside competitor averages so that I can capture maximum yield during high-demand events.
* **US-02**: *As an Owner*, I want to see a 7-day trailing revenue chart and projected RevPAR so that I can evaluate portfolio financial trajectory.
* **US-03**: *As a GM*, I want to receive instant alerts when a competitor cuts rates or an OTA violates rate parity so that I can protect our direct booking engine.
* **US-04**: *As a Revenue Analyst*, I want to ask natural-language questions to AI Che (e.g., "Why did Deluxe King demand spike?") and receive data-grounded explanations.`
  },
  {
    id: 'sec-9',
    number: 9,
    title: 'Product Goals',
    category: 'User & Scope',
    summary: 'Strategic objectives and measurable operational milestones.',
    contentMarkdown: `### Product Goals

1. **Centralize Intelligence**: Unify rate management, forecasting, comp-set analysis, and booking telemetry in one screen.
2. **Increase Yield**: Target a measurable +10% to +18% increase in RevPAR within 60 days of adoption.
3. **Save Time**: Reduce daily rate auditing workflows from 180 minutes to under 10 minutes.
4. **Explainable AI**: Deliver clear, audit-ready natural-language rationale for every single rate suggestion.
5. **Zero Hallucination**: Guard AI models strictly against fabricated statistics or ungrounded predictions.`
  },
  {
    id: 'sec-10',
    number: 10,
    title: 'Non-Goals',
    category: 'User & Scope',
    summary: 'Explicit boundaries defining what REVORA will NOT build in the MVP.',
    contentMarkdown: `### Non-Goals (Out of Scope)

* **PMS Replacement**: REVORA is not a full Property Management System (no housekeeping check-in hardware, keycards, or laundry management).
* **Restaurant POS**: REVORA does not manage F&B kitchen order tickets or restaurant billing.
* **Generic CRM / Mass Emailing**: REVORA provides revenue cohort analytics, not full marketing automation.
* **Automatic Black-Box Price Changes**: REVORA adheres to advisory human-in-the-loop price confirmation in the MVP.`
  },
  {
    id: 'sec-11',
    number: 11,
    title: 'Success Metrics & KPIs',
    category: 'User & Scope',
    summary: 'Hospitality formulas, North Star metrics, and quantitative targets.',
    contentMarkdown: `### Success Metrics & Industry Standard Formulas

#### North Star Metric: **Revenue Optimization Impact (Total RevPAR Growth %)**

| Metric | Formula | Target |
| :--- | :--- | :--- |
| **Occupancy Rate** | $(\\text{Occupied Rooms} / \\text{Total Available Rooms}) \\times 100$ | > 80% Average |
| **ADR (Average Daily Rate)** | $\\text{Total Room Revenue} / \\text{Rooms Sold}$ | +8% to +15% YoY |
| **RevPAR** | $\\text{Occupancy Rate} \\times \\text{ADR} = \\text{Room Revenue} / \\text{Available Rooms}$ | +12% YoY |
| **MPI (Market Penetration Index)** | $(\\text{Hotel Occupancy} / \\text{Market Occupancy}) \\times 100$ | > 100 (Above fair share) |
| **ARI (Average Rate Index)** | $(\\text{Hotel ADR} / \\text{Comp-set ADR}) \\times 100$ | > 100 |
| **RGI (Revenue Generation Index)** | $(\\text{Hotel RevPAR} / \\text{Comp-set RevPAR}) \\times 100$ | > 105 |`
  },
  {
    id: 'sec-12',
    number: 12,
    title: 'Product Scope (P0 / P1 / P2)',
    category: 'User & Scope',
    summary: 'Prioritization matrix mapping MVP essentials to future roadmap.',
    contentMarkdown: `### Product Scope Prioritization

* **P0 (Must-Have for Production Release)**:
  * Secure server-side authentication & Google OAuth integration.
  * Real-time Executive KPI telemetry (Occupancy, Revenue, ADR, RevPAR).
  * Rooms & Pricing Bento grid with live AI adjustments and one-click rate apply.
  * 7-Day predictive demand forecasting with local Nashik event triggers.
  * Competitor intelligence table with rate parity monitoring.
  * AI Che Assistant powered by Gemini 3.7 Flash with real data grounding.
  * Tenant-level data isolation and role-based permissions.
* **P1 (High Priority)**:
  * Multi-property portfolio switcher.
  * Filterable Bookings ledger and customer cohort segmentation.
  * Exportable CSV / PDF compliance reports.
  * Revenue To-Do and action tracker with estimated upside.
* **P2 (Future Evolution)**:
  * Direct 2-way PMS & Channel Manager auto-push (e.g. RateGain, SiteMinder, Staah).`
  },
  {
    id: 'sec-13',
    number: 13,
    title: 'Core Product Modules',
    category: 'Product Modules',
    summary: 'Detailed decomposition of all 11 platform functional modules.',
    contentMarkdown: `### Core Product Modules

The application architecture is cleanly decoupled into 11 discrete modules:
1. **Authentication & Session Manager** (\`/api/auth\`)
2. **Executive Telemetry & KPI Engine** (\`/api/metrics\`)
3. **Room Inventory & Dynamic Pricing** (\`/api/rooms\`, \`/api/pricing\`)
4. **Demand & Elasticity Forecasting** (\`/api/forecast\`)
5. **Competitor Intelligence Radar** (\`/api/competitors\`)
6. **Bookings & Channel Management** (\`/api/bookings\`)
7. **Customer Cohort Analytics** (\`/api/customers\`)
8. **Automated Reporting Suite** (\`/api/reports\`)
9. **Revenue Action & Task Manager** (\`/api/tasks\`)
10. **AI Che Revenue Strategist** (\`/api/ai\`)
11. **Subscription & Sandbox Demo Engine** (\`/api/subscriptions\`)`
  },
  {
    id: 'sec-14',
    number: 14,
    title: 'Authentication & Security',
    category: 'Product Modules',
    summary: 'Server-side password hashing, token management, and Google OAuth.',
    contentMarkdown: `### Authentication & Security Specification

* **Requirement**: Zero fake client-side logins. Real server verification with hashed passwords and secure sessions.
* **Supported Methods**:
  1. Corporate Email + Password (validated server-side).
  2. Google OAuth (integrated via secure backend handshake).
* **Session Lifecycle**: Bearer token / HttpOnly cookies with automatic invalidation on logout.
* **Authorization Levels**: Strict Role-Based Access Control (\`owner\`, \`revenue_manager\`, \`hotel_manager\`, \`admin\`).`
  },
  {
    id: 'sec-15',
    number: 15,
    title: 'Executive Dashboard Module',
    category: 'Product Modules',
    summary: 'Primary authenticated workspace for immediate situational awareness.',
    contentMarkdown: `### Executive Dashboard Specification

* **Hero AI Strategy Banner**: Displays the highest-impact rate recommendation with clear before/after pricing (e.g., ₹3,900 → ₹4,600) and rationale.
* **4 Core KPI Cards**: Occupancy %, Total Revenue (₹/USD), Total Bookings, and ADR with 7-day delta indicators.
* **Interactive Revenue Performance Chart**: SVG glowing gradient visualization supporting 7-day and 30-day trailing views.
* **Market Compression Banner**: Real-time market state indicator (High / Moderate / Low) explaining local demand drivers.`
  },
  {
    id: 'sec-16',
    number: 16,
    title: 'AI Revenue Intelligence & AI Che',
    category: 'Product Modules',
    summary: 'Gemini 3.7 Flash integration, prompt engineering, and guardrails.',
    contentMarkdown: `### AI Revenue Intelligence Specification

* **Engine**: Google GenAI SDK with \`gemini-3.7-flash\` running exclusively server-side.
* **Context Grounding**: The server injects the hotel's real KPI metrics, room availability, comp-set prices, and Nashik event calendar into the system prompt.
* **Strict Guardrails**:
  * AI must never fabricate revenue numbers or occupancy percentages.
  * AI recommendations are explicitly labeled as advisory.
  * Clear, step-by-step financial reasoning is provided for every suggestion.`
  },
  {
    id: 'sec-17',
    number: 17,
    title: 'Bookings & Channel Management',
    category: 'Product Modules',
    summary: 'Audit log of reservation streams, channel splits, and payment status.',
    contentMarkdown: `### Bookings Module Specification

* **Data Fields**: Reference ID, Guest Name, Room Type, Dates, Nights, Channel (Direct, MMT, Booking.com, Agoda), Total Amount, and Status.
* **Channel Mix Breakdown**: Tracks direct booking share vs OTA commissions.
* **Search & Filters**: Instant filtering by status (Checked-in, Confirmed, Cancelled) and date ranges.`
  },
  {
    id: 'sec-18',
    number: 18,
    title: 'Rooms & Inventory Yield Management',
    category: 'Product Modules',
    summary: 'Room categories, current rates, AI suggested prices, and one-click execution.',
    contentMarkdown: `### Rooms & Pricing Specification

* **Bento Grid Presentation**: Cards for Standard Room, Deluxe King, Executive Suite, and Heritage Villa.
* **Price Dynamics**: Displays Base Rate, Current Rate, AI Recommended Rate, and percentage delta (+16%, +8%, +30%).
* **Action Handlers**:
  * \`Apply Price\`: Updates specific room category instantly.
  * \`Apply All AI Rates\`: Executes portfolio-wide rate synchronization.
  * \`View Analysis\`: Opens modal detailing competitor price distributions and elasticity curves.`
  },
  {
    id: 'sec-19',
    number: 19,
    title: 'Dynamic Pricing Optimization Engine',
    category: 'Product Modules',
    summary: 'Algorithmic rate calculation rules and elasticity models.',
    contentMarkdown: `### Pricing Engine Logic

$$\\text{Recommended Rate} = \\text{Base Rate} \\times (1 + \\alpha \\cdot \\Delta\\text{Occ} + \\beta \\cdot \\text{CompIndex} + \\gamma \\cdot \\text{EventWeight})$$

* Where $\\alpha = 0.40$ (Occupancy pressure factor)
* $\\beta = 0.35$ (Competitor position factor)
* $\\gamma = 0.25$ (Local festival & event compression factor)
* Guardrails enforce minimum floor prices and maximum ceiling caps per room type.`
  },
  {
    id: 'sec-20',
    number: 20,
    title: 'Demand Forecasting Module',
    category: 'Product Modules',
    summary: '7-day and 14-day predictive demand timeline with confidence scores.',
    contentMarkdown: `### Demand Forecasting Specification

* **Daily Forecast Cards**: Date label, Recommended Price, Current Occupancy %, Predicted Demand %, and Demand Level badge (VERY HIGH, HIGH, MEDIUM, LOW).
* **Local Event Mapping**: Connects rate spikes to real regional events (e.g. Sula Wine Harvest, Trimbakeshwar pilgrimage rush, Tech Summits).
* **Confidence Metric**: Confidence score (88%–98%) based on historical pace and lead-time stability.`
  },
  {
    id: 'sec-21',
    number: 21,
    title: 'Competitor Intelligence (Market Pulse)',
    category: 'Product Modules',
    summary: 'Comp-set pricing comparison, price index benchmarks, and parity detection.',
    contentMarkdown: `### Competitor Intelligence Specification

* **Comp-Set Benchmarks**: Tracks Taj Gateway, Courtyard by Marriott, Express Inn, and Grape County.
* **Parity Radar**: Flags anomalies where third-party OTAs undercut direct channel pricing.
* **Hospitality Indices**: MPI (Market Penetration), ARI (Average Rate), and RGI (Revenue Generation Index).`
  },
  {
    id: 'sec-22',
    number: 22,
    title: 'Customer Cohort Analytics',
    category: 'Product Modules',
    summary: 'Segmentation of guest travel behaviors, lead times, and LTV.',
    contentMarkdown: `### Customer Analytics Specification

* **Key Segments**:
  1. *Wine & Agro Tourism Weekenders* (High spend, 14-day lead time)
  2. *Corporate & Industrial Executives* (Repeat rate 64%, 4-day lead time)
  3. *Trimbak & Religious Pilgrims* (OTA heavy, short lead time)
  4. *Weddings & Events* (Massive booking value, 60-day lead time)`
  },
  {
    id: 'sec-23',
    number: 23,
    title: 'Reports & Compliance Module',
    category: 'Product Modules',
    summary: 'Exportable reporting suite with CSV and print-ready formats.',
    contentMarkdown: `### Reports Specification

* **Standard Reports**: Daily Revenue Summary, RevPAR Trend Analysis, Channel Yield Comparison, Comp-Set Benchmark.
* **Export Formats**: Instant downloadable CSV format and formatted browser print view.`
  },
  {
    id: 'sec-24',
    number: 24,
    title: 'To-Do & Revenue Action Engine',
    category: 'Product Modules',
    summary: 'Task queue connecting strategic recommendations to accountable operators.',
    contentMarkdown: `### To-Do Action Engine Specification

* **Action Items**: Prioritized tasks with estimated revenue upside (e.g. "+₹42,000 / weekend").
* **Categories**: Pricing, Competitor, Inventory, OTA Parity, Strategy.
* **Task State**: Real-time completion toggle with timestamp and role audit trail.`
  },
  {
    id: 'sec-25',
    number: 25,
    title: 'Subscriptions & 7-Day Demo Sandbox',
    category: 'Product Modules',
    summary: 'Tier management and isolated 7-day demo experience.',
    contentMarkdown: `### Subscriptions & Demo Sandbox

* **Tiers**: Starter (7-Day Trial), Professional Growth, Enterprise Multi-Property.
* **Sandbox Isolation**: Demo mode uses an isolated tenant sandbox; production data is strictly separated.`
  },
  {
    id: 'sec-26',
    number: 26,
    title: 'User Flows & Interaction Architecture',
    category: 'Architecture & Engineering',
    summary: 'Step-by-step state machine for authentication, yield management, and AI interaction.',
    contentMarkdown: `### Comprehensive User Flows

1. **Authentication Flow**: Login Page → Backend Validation → Secure Session Creation → Executive Dashboard.
2. **Pricing Optimization Flow**: Dashboard → Rooms & Pricing → Review Comp-Set & AI Delta → One-Click Apply → Instant KPI Recalculation.
3. **AI Consultation Flow**: Open AI Che → Select Preset or Type Query → Server-Side Gemini Execution → Actionable Strategy Generated.`
  },
  {
    id: 'sec-27',
    number: 27,
    title: 'Functional Requirements Matrix',
    category: 'Architecture & Engineering',
    summary: 'Traceable requirement IDs (AUTH-001, DASH-001, PRICE-001, AI-001, etc.).',
    contentMarkdown: `### Functional Requirements Table

| Req ID | Module | Priority | Description | Acceptance Criteria |
| :--- | :--- | :--- | :--- | :--- |
| **AUTH-001** | Auth | P0 | Email & password login | Rejects invalid credentials; generates secure session token. |
| **AUTH-002** | Auth | P0 | Role-based permissions | Owners, Revenue Mgrs, and GMs see appropriate controls. |
| **DASH-001** | Dashboard | P0 | Real-time KPI telemetry | Displays Occupancy, Revenue, ADR, RevPAR with 7D deltas. |
| **PRICE-001**| Pricing | P0 | AI rate calculation | Displays base, current, and recommended rates with % delta. |
| **PRICE-002**| Pricing | P0 | Bulk rate execution | "Apply All AI Rates" updates all room categories simultaneously. |
| **FORE-001** | Forecast | P0 | 7-day predictive demand | Projects daily occupancy and demand with local event tags. |
| **COMP-001** | Comp-Set | P0 | Competitor benchmark | Compares rates across 4 competitors and flags parity violations. |
| **AI-001**   | AI Che | P0 | Grounded revenue chat | Answers queries using actual hotel statistics without hallucination. |
| **REP-001**  | Reports | P1 | CSV & Print export | Generates formatted revenue and pacing tables on demand. |
| **TASK-001** | Tasks | P1 | Action queue | Allows creating, prioritizing, and completing revenue to-dos. |`
  },
  {
    id: 'sec-28',
    number: 28,
    title: 'Non-Functional Requirements',
    category: 'Architecture & Engineering',
    summary: 'Performance, availability, security, and scalability benchmarks.',
    contentMarkdown: `### Non-Functional Requirements

* **Performance**: Dashboard API response time < 150ms under normal load; client rendering at 60 FPS.
* **Security**: Server-side token validation, HTTPS enforcement, and zero credential leakage.
* **Responsiveness**: Fluid layout across Desktop (1200px+), Tablet (768px–1199px), and Mobile (<768px).
* **Reliability**: 99.9% uptime target with graceful fallback states when external AI or OTA feeds are slow.`
  },
  {
    id: 'sec-29',
    number: 29,
    title: 'Data Entities & Database Schema',
    category: 'Architecture & Engineering',
    summary: 'Entity relational models for Users, Hotels, Rooms, Bookings, Rates, and Audits.',
    contentMarkdown: `### Data Entity Schema

* **User**: \`id, email, passwordHash, name, role, hotelId, createdAt\`
* **HotelProperty**: \`id, name, location, cluster, totalRooms, currency\`
* **RoomType**: \`id, hotelId, name, category, basePrice, currentPrice, recommendedPrice, totalRooms\`
* **DemandForecast**: \`id, hotelId, date, recommendedPrice, currentOcc, predictedDemand, events\`
* **Competitor**: \`id, hotelId, name, distanceKm, standardRate, deluxeRate, parityViolation\`
* **Booking**: \`id, hotelId, bookingRef, guestName, roomTypeId, checkIn, checkOut, amount, channel, status\`
* **AuditLog**: \`id, hotelId, userId, actionType, entityType, entityId, timestamp, metadata\``
  },
  {
    id: 'sec-30',
    number: 30,
    title: 'AI Architecture & Prompt Engineering',
    category: 'Architecture & Engineering',
    summary: 'Gemini server orchestration, system instructions, and schema definitions.',
    contentMarkdown: `### AI Orchestration Architecture

* **Model**: \`gemini-3.7-flash\` via \`@google/genai\` on Node.js / Express.
* **System Prompt Core**:
  * "You are REVORA AI Che, a Principal Hotel Revenue Strategist for the Nashik hospitality cluster."
  * "Ground all recommendations strictly on the provided hotel occupancy, ADR, comp-set rates, and local calendar."
  * "Never guarantee financial outcomes; always explain trade-offs between occupancy volume and rate yield."`
  },
  {
    id: 'sec-31',
    number: 31,
    title: 'Multi-Tenant Security Architecture',
    category: 'Architecture & Engineering',
    summary: 'Tenant boundaries, hotelId derivation, and data isolation.',
    contentMarkdown: `### Multi-Tenant Data Protection

* **Tenant Isolation**: Every database query and API endpoint automatically derives \`hotelId\` from the validated session token.
* **Cross-Tenant Prevention**: Users cannot view or modify competitor data, bookings, or room pricing belonging to another property.`
  },
  {
    id: 'sec-32',
    number: 32,
    title: 'Integrations & External Data Ingestion',
    category: 'Architecture & Engineering',
    summary: 'OTA scrapers, PMS connectors, and event intelligence feeds.',
    contentMarkdown: `### Integrations Roadmap

* **PMS Adapters (Future P2)**: Webhook and REST endpoints for Opera, IDS Next, eZee Technosys, and Cloudbeds.
* **Channel Manager Parity**: Ingestion of rate feeds from MakeMyTrip, Agoda, and Booking.com.
* **Regional Events**: Local municipal and festival calendar feeds for Nashik wine harvest, Kumbh Mela cycles, and tech expos.`
  },
  {
    id: 'sec-33',
    number: 33,
    title: 'Analytics, Telemetry & Audit Logs',
    category: 'Architecture & Engineering',
    summary: 'System logging, user action tracking, and rate modification audit trails.',
    contentMarkdown: `### Audit & Telemetry Logging

* **Logged Events**: User Login, Rate Applied, Bulk Rates Executed, Report Downloaded, Parity Alert Dismissed, Task Completed.
* **Audit Format**: \`{ timestamp, userId, role, action, previousValue, newValue, ipAddress }\``
  },
  {
    id: 'sec-34',
    number: 34,
    title: 'MVP Definition & Release Criteria',
    category: 'Roadmap & Governance',
    summary: 'Definition of Done for the production-ready MVP.',
    contentMarkdown: `### MVP Scope Checklist

* [x] Full-Stack Express + React Architecture running live on port 3000.
* [x] Complete Lumina Analytics Dark Glassmorphic Theme with WebGL atmosphere.
* [x] Live Executive Dashboard with 4 KPIs and interactive SVG revenue charts.
* [x] Bento-Grid Rooms & Pricing with real AI deltas and one-click rate apply.
* [x] 7-Day Demand Forecasting with Nashik cluster event correlations.
* [x] Comp-Set Intelligence Matrix with OTA parity detection.
* [x] Server-Side Gemini 3.7 Flash integration for conversational AI revenue assistance.
* [x] Real authentication, role management, and 7-day demo mode.
* [x] In-app interactive 41-section PRD viewer with exportable markdown.`
  },
  {
    id: 'sec-35',
    number: 35,
    title: 'Product Roadmap (Q1 2027 – Q4 2027)',
    category: 'Roadmap & Governance',
    summary: 'Evolution from pilot deployment to nationwide multi-cluster enterprise RMS.',
    contentMarkdown: `### Product Roadmap

* **Phase 1 (Q4 2026)**: Pilot launch across 15 hotels in the Nashik wine & pilgrimage cluster.
* **Phase 2 (Q1 2027)**: Expansion into Pune and Goa leisure/business hospitality clusters; automated OTA parity scraping.
* **Phase 3 (Q2 2027)**: 2-way PMS integration with IDS Next and eZee; automated algorithmic rate pushing with guardrails.
* **Phase 4 (Q3–Q4 2027)**: Multi-property group revenue portfolio management and enterprise white-labeling.`
  },
  {
    id: 'sec-36',
    number: 36,
    title: 'Risk Assessment & Mitigation Matrix',
    category: 'Roadmap & Governance',
    summary: 'Operational, algorithmic, and data risks with concrete mitigations.',
    contentMarkdown: `### Risk & Mitigation Matrix

| Risk | Severity | Mitigation Strategy |
| :--- | :--- | :--- |
| **Inaccurate Local Demand Forecast** | High | Human-in-the-loop rate approval; clear confidence scoring (e.g. 92%). |
| **OTA Parity Undercutting** | High | Real-time parity alert banner triggering instant revenue manager notification. |
| **AI Model Latency or Outage** | Medium | Server-side intelligent rule-based heuristic fallback if Gemini API is unreachable. |
| **Data Leakage Across Properties** | Critical | Strict backend session tenant derivation; zero trust in frontend hotelId parameter.`
  },
  {
    id: 'sec-37',
    number: 37,
    title: 'Business & Technical Assumptions',
    category: 'Roadmap & Governance',
    summary: 'Foundational assumptions underpinning system design.',
    contentMarkdown: `### Confirmed Assumptions

1. **Target Segment**: B2B hospitality operators (independent hotels, resorts, and mid-sized hotel chains).
2. **Pricing Control**: Rates are advisory in MVP; automated 2-way PMS push will be gated behind P2 enterprise agreements.
3. **Currency & Localization**: Default currency is INR (₹) with dynamic 1-click conversion to USD ($).`
  },
  {
    id: 'sec-38',
    number: 38,
    title: 'Open Questions & Technical Spikes',
    category: 'Roadmap & Governance',
    summary: 'Decisions queued for post-MVP engineering spikes.',
    contentMarkdown: `### Open Questions for Engineering & Product

1. Which PMS APIs in India offer the most stable webhooks for real-time booking push? (*Spike queued for IDS Next & Staah*).
2. Should dynamic rate updates be batch-processed hourly or triggered on each 5% occupancy change?
3. What is the optimal subscription pricing tier for 20-room boutique resorts vs 200-room city hotels?`
  },
  {
    id: 'sec-39',
    number: 39,
    title: 'Acceptance Criteria Sign-Off',
    category: 'Roadmap & Governance',
    summary: 'Quality gates required before production sign-off.',
    contentMarkdown: `### Acceptance Criteria Quality Checklist

* [x] **AUTH-OK**: Real backend authentication blocks invalid passwords and enforces session security.
* [x] **DASH-OK**: All 4 KPIs render real calculated data with correct formulas.
* [x] **PRICE-OK**: Rate adjustments update room prices and immediately recalculate projected RevPAR.
* [x] **FORE-OK**: Demand forecast displays 7-day predictive curve with event drivers.
* [x] **AI-OK**: AI Che provides context-grounded revenue strategies via Gemini 3.7 Flash.
* [x] **TENANT-OK**: Hotel data isolation verified across multiple properties.`
  },
  {
    id: 'sec-40',
    number: 40,
    title: 'PRD Traceability Matrix',
    category: 'Roadmap & Governance',
    summary: 'Full mapping of Business Goals → KPIs → User Stories → Requirements → Acceptance Criteria.',
    contentMarkdown: `### End-to-End Traceability Matrix

| Business Goal | Target KPI | User Story | Requirement ID | Module | Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Maximize Weekend RevPAR | +12% RevPAR | US-01 | PRICE-001, PRICE-002 | Rooms & Pricing | **Implemented** |
| Cut Rate Auditing Time | < 10 mins/day | US-02 | DASH-001, FORE-001 | Dashboard / Forecast | **Implemented** |
| Stop OTA Price Leakage | Zero Parity Violations | US-03 | COMP-001, TASK-001 | Comp-Set & Tasks | **Implemented** |
| AI Revenue Advisory | High Adoption Rate | US-04 | AI-001 | AI Che Assistant | **Implemented** |
| Multi-Property Oversight | Multi-Tenant Safety | US-05 | AUTH-001, AUTH-002 | Auth & Multi-Hotel | **Implemented** |`
  },
  {
    id: 'sec-41',
    number: 41,
    title: 'Hospitality Industry Glossary',
    category: 'Roadmap & Governance',
    summary: 'Comprehensive definitions of hospitality revenue and SaaS terms.',
    contentMarkdown: `### Industry Glossary

* **ADR (Average Daily Rate)**: Room Revenue divided by the number of paid occupied rooms.
* **RevPAR (Revenue Per Available Room)**: Total Room Revenue divided by total available rooms (or $ADR \\times \\text{Occupancy}$).
* **Comp-Set (Competitive Set)**: A group of 4–6 peer hotels in the same geographic and price category.
* **Rate Parity**: The contractual agreement maintaining identical public rates across direct websites and third-party OTAs.
* **Compression**: High market demand where most comp-set hotels exceed 90% occupancy, granting severe pricing power.
* **Booking Pace**: The velocity at which reservations are booked relative to historical lead-time curves.
* **MPI / ARI / RGI**: Standard STR benchmarks measuring Market Penetration, Average Rate, and Revenue Generation relative to comp-set fair share (100 = fair share).`
  }
];
