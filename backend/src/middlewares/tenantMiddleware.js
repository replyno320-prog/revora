"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.tenantMiddleware = tenantMiddleware;
const errors_1 = require("../constants/errors");
function tenantMiddleware(req, res, next) {
    if (!req.user || !req.user.hotel_id) {
        throw new errors_1.AppError('Tenant context missing from session.', 400, 'VALIDATION_ERROR');
    }
    // Derive tenantId directly from authenticated session, overriding any client param
    req.tenantId = req.user.hotel_id;
    next();
}
