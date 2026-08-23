"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.authMiddleware = authMiddleware;
const sessionRepository_1 = require("../repositories/sessionRepository");
const errors_1 = require("../constants/errors");
function authMiddleware(req, res, next) {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        throw new errors_1.AppError('Authentication required. Please log in.', 401, 'UNAUTHORIZED');
    }
    const token = authHeader.split(' ')[1];
    const user = sessionRepository_1.sessionRepository.findUserByToken(token);
    if (!user) {
        throw new errors_1.AppError('Invalid or expired session. Please log in again.', 401, 'INVALID_SESSION');
    }
    req.user = user;
    req.tenantId = user.hotel_id;
    next();
}
