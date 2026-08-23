"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.requireRole = requireRole;
const errors_1 = require("../constants/errors");
function requireRole(...allowedRoles) {
    return (req, res, next) => {
        if (!req.user) {
            throw new errors_1.AppError('Authentication required.', 401, 'UNAUTHORIZED');
        }
        if (!allowedRoles.includes(req.user.role)) {
            throw new errors_1.AppError('Access denied. Insufficient permissions for this action.', 403, 'FORBIDDEN');
        }
        next();
    };
}
