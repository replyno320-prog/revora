# DEPLOYMENT SPECIFICATION

## Environment Setup
`.env.example` template:
```env
PORT=3000
NODE_ENV=production
DATABASE_PATH=./data/revora.db
JWT_SECRET=your-production-secret-key
GEMINI_API_KEY=your-gemini-api-key
CORS_ORIGIN=*
```

## Build & Run
- Dev: `npm run dev` (`tsx server.ts`)
- Build: `npm run build` (`vite build && esbuild server.ts --bundle --platform=node --format=cjs --packages=external --outfile=dist/server.cjs`)
- Production Start: `npm run start` (`node dist/server.cjs`)
