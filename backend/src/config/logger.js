"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.logger = void 0;
const env_1 = require("./env");
function formatTimestamp() {
    return new Date().toISOString();
}
function log(level, message, meta) {
    const entry = Object.assign({ timestamp: formatTimestamp(), level,
        message }, (meta ? { meta } : {}));
    if (env_1.ENV.isProduction) {
        // Structured JSON output for production log aggregation
        console.log(JSON.stringify(entry));
    }
    else {
        const prefix = `[${entry.timestamp}] [${level.toUpperCase()}]`;
        if (meta) {
            console.log(`${prefix} ${message}`, meta);
        }
        else {
            console.log(`${prefix} ${message}`);
        }
    }
}
exports.logger = {
    debug: (message, meta) => log('debug', message, meta),
    info: (message, meta) => log('info', message, meta),
    warn: (message, meta) => log('warn', message, meta),
    error: (message, meta) => log('error', message, meta),
};
