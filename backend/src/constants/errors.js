"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ERROR_CODES = exports.AppError = void 0;
class AppError extends Error {
    constructor(message, statusCode = 500, code = 'INTERNAL_ERROR', errors) {
        super(message);
        this.statusCode = statusCode;
        this.code = code;
        this.errors = errors;
        Object.setPrototypeOf(this, new.target.prototype);
    }
}
exports.AppError = AppError;
exports.ERROR_CODES = {
    UNAUTHORIZED: 'UNAUTHORIZED',
    INVALID_SESSION: 'INVALID_SESSION',
    FORBIDDEN: 'FORBIDDEN',
    NOT_FOUND: 'NOT_FOUND',
    VALIDATION_ERROR: 'VALIDATION_ERROR',
    MISSING_CREDENTIALS: 'MISSING_CREDENTIALS',
    AUTHENTICATION_FAILED: 'AUTHENTICATION_FAILED',
    USER_EXISTS: 'USER_EXISTS',
    OAUTH_FAILED: 'OAUTH_FAILED',
    INTERNAL_ERROR: 'INTERNAL_ERROR',
};
