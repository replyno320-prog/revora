# SYSTEM ARCHITECTURE

## Layer Diagram
```text
HTTP Request
   ↓
Middleware Stack (Logger → CORS → Helmet → Auth → Tenant)
   ↓
Route Handler (Express Router)
   ↓
Controller Layer (HTTP status, request extraction, response formatting)
   ↓
Service Layer (Business rules, calculations, AI orchestration)
   ↓
Repository Layer (Database queries, sql.js execution)
   ↓
SQLite Database (Persistent storage)
```

## Directory Layout
```text
/
├── frontend/             # React 19 + TailwindCSS 4 Frontend
│   ├── assets/           # Media & static assets
│   ├── src/              # React components, views, data types
│   ├── index.html        # HTML entry point
│   ├── package.json      # UI dependencies & scripts
│   ├── tsconfig.json     # Frontend TypeScript config
│   └── vite.config.ts    # Vite bundler & API proxy config
│
├── backend/              # Express + SQLite Backend Layer
│   ├── data/             # SQLite persistent database (revora.db)
│   ├── src/
│   │   ├── config/       # Database setup, environment configs, logger, schema seeder
│   │   ├── controllers/  # HTTP request handlers
│   │   ├── middlewares/  # Auth, role, tenant, error handling
│   │   ├── models/       # Entity schemas & TypeScript DTOs
│   │   ├── repositories/ # Data access layer (sql.js prepared queries)
│   │   ├── routes/       # Express router definitions
│   │   ├── services/     # Business logic & AI orchestration
│   │   ├── utils/        # Password hashing & security helpers
│   │   ├── validators/   # Payload validators
│   │   └── server.ts     # Backend server entry point
│   └── package.json      # Backend dependencies & scripts
│
├── docs/                 # Persistent AI Context documentation
└── package.json          # Master orchestration scripts (npm run dev, dev:backend, dev:frontend)
```

## Data Isolation Architecture
Session tokens map strictly to `userId` and `hotelId`. Middleware populates `req.user` and `req.tenantId`. All repository operations append `WHERE hotel_id = ?` automatically.
