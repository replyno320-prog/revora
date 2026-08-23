# VALIDATION SPECIFICATION

## Input Validators
- `authValidator.ts`:
  - `validateLoginInput`: Email format & non-empty password
  - `validateRegisterInput`: Min password length (4), valid email, required name
- Query parameter & Path parameter sanitization in Controllers
