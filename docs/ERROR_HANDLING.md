# ERROR HANDLING SPECIFICATION

## Response Format
All API error responses adhere strictly to this JSON structure:
```json
{
  "success": false,
  "message": "Human-readable description of error",
  "code": "ERROR_CODE_ENUM",
  "errors": []
}
```

## Standard Error Codes
- `UNAUTHORIZED` (401): Missing or malformed Bearer token
- `INVALID_SESSION` (401): Session expired or deleted
- `FORBIDDEN` (403): User role lacks permission
- `NOT_FOUND` (404): Resource not found
- `VALIDATION_ERROR` (400): Missing or invalid payload fields
- `AUTHENTICATION_FAILED` (401): Wrong password or user not found
- `USER_EXISTS` (409): Account email conflict
- `INTERNAL_ERROR` (500): Server error
