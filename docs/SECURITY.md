# SECURITY SPECIFICATION

## Authentication & Passwords
- Passwords stored using PBKDF2 with SHA-512 and random 16-byte hex salts (1000 iterations in dev, 100k production recommendation).
- Bearer session tokens generated with 32-byte cryptographic random bytes (`crypto.randomBytes(32)`).
- Session expiration set to 7 days with automatic invalidation on logout.

## Multi-Tenant Security
- Strict zero-trust on client parameters for property boundaries. `tenantId` is strictly derived from verified session tokens via `tenantMiddleware`.
- Cross-tenant data leaks prevented at repository level.

## HTTP Security Headers & CORS
- `helmet` middleware active to set default security headers (`X-Content-Type-Options`, `X-Frame-Options`, etc.).
- `cors` configured with environment-controlled origins.

## Input Sanitization & Injection Prevention
- All database queries use parameterized prepared statements in `sql.js` (`stmt.bind(params)`). Direct string concatenation prohibited.
- Error responses never leak stack traces, database structure, or internal exceptions in production.
