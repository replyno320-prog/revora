"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.errorHandler = errorHandler;
const errors_1 = require("../constants/errors");
const logger_1 = require("../config/logger");
function errorHandler(err, req, res, _next) {
    if (err instanceof errors_1.AppError) {
        logger_1.logger.warn(`AppError [${err.code}]: ${err.message}`, { path: req.path });
        res.status(err.statusCode).json(Object.assign({ success: false, message: err.message, code: err.code }, (err.errors ? { errors: err.errors } : {})));
        return;
    }
    logger_1.logger.error(`Unhandled Error: ${err.message}`, { stack: err.stack, path: req.path });
    res.status(500).json({
        success: false,
        message: 'An unexpected internal server error occurred.',
        code: 'INTERNAL_ERROR',
    });
}
