"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validateLoginInput = validateLoginInput;
exports.validateRegisterInput = validateRegisterInput;
const errors_1 = require("../constants/errors");
function validateLoginInput(body) {
    const { email, password } = body || {};
    if (!email || typeof email !== 'string' || !email.includes('@')) {
        throw new errors_1.AppError('A valid email address is required.', 400, 'MISSING_CREDENTIALS');
    }
    if (!password || typeof password !== 'string' || password.trim().length === 0) {
        throw new errors_1.AppError('Password is required.', 400, 'MISSING_CREDENTIALS');
    }
    return { email: email.trim().toLowerCase(), password };
}
function validateRegisterInput(body) {
    const { email, password, name, role, hotelName } = body || {};
    if (!email || !email.includes('@')) {
        throw new errors_1.AppError('A valid email address is required.', 400, 'VALIDATION_ERROR');
    }
    if (!password || password.length < 4) {
        throw new errors_1.AppError('Password must be at least 4 characters long.', 400, 'VALIDATION_ERROR');
    }
    if (!name || name.trim().length === 0) {
        throw new errors_1.AppError('Name is required.', 400, 'VALIDATION_ERROR');
    }
    return { email: email.trim().toLowerCase(), password, name: name.trim(), role, hotelName };
}
