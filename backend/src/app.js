"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.createApp = createApp;
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const helmet_1 = __importDefault(require("helmet"));
const env_1 = require("./config/env");
const errorHandler_1 = require("./middlewares/errorHandler");
// Route Imports
const auth_routes_1 = __importDefault(require("./routes/auth.routes"));
const ai_routes_1 = __importDefault(require("./routes/ai.routes"));
const hotel_routes_1 = __importDefault(require("./routes/hotel.routes"));
const room_routes_1 = __importDefault(require("./routes/room.routes"));
const forecast_routes_1 = __importDefault(require("./routes/forecast.routes"));
const competitor_routes_1 = __importDefault(require("./routes/competitor.routes"));
const booking_routes_1 = __importDefault(require("./routes/booking.routes"));
const task_routes_1 = __importDefault(require("./routes/task.routes"));
function createApp() {
    const app = (0, express_1.default)();
    // Security & Middleware Stack
    app.use((0, helmet_1.default)({
        contentSecurityPolicy: false, // Vite handles CSP in dev
    }));
    app.use((0, cors_1.default)({
        origin: env_1.ENV.CORS_ORIGIN,
        credentials: true,
    }));
    app.use(express_1.default.json({ limit: '10mb' }));
    app.use(express_1.default.urlencoded({ extended: true }));
    // Health Check Endpoint
    app.get('/api/health', (req, res) => {
        res.json({
            status: 'healthy',
            platform: 'REVORA AI Revenue Optimization',
            version: '1.0.0',
            timestamp: new Date().toISOString(),
            environment: env_1.ENV.NODE_ENV,
        });
    });
    // Mount API Modules
    app.use('/api/auth', auth_routes_1.default);
    app.use('/api/ai', ai_routes_1.default);
    // Modular V1 Data APIs
    app.use('/api/v1/hotels', hotel_routes_1.default);
    app.use('/api/v1/hotels', room_routes_1.default);
    app.use('/api/v1/hotels', forecast_routes_1.default);
    app.use('/api/v1/hotels', competitor_routes_1.default);
    app.use('/api/v1/hotels', booking_routes_1.default);
    app.use('/api/v1/hotels', task_routes_1.default);
    // Centralized Error Handler (must be last)
    app.use(errorHandler_1.errorHandler);
    return app;
}
