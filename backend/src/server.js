"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const path_1 = __importDefault(require("path"));
const dotenv_1 = __importDefault(require("dotenv"));
const vite_1 = require("vite");
const app_1 = require("./app");
const schema_1 = require("./config/schema");
const env_1 = require("./config/env");
const logger_1 = require("./config/logger");
dotenv_1.default.config();
function startServer() {
    return __awaiter(this, void 0, void 0, function* () {
        try {
            // 1. Initialize Database Schema & Seed Data
            yield (0, schema_1.initializeDatabaseSchema)();
            logger_1.logger.info('Database initialized and ready.');
            // 2. Create Express App
            const app = (0, app_1.createApp)();
            // 3. Vite Middleware (Dev) vs Static Frontend Files (Prod)
            const frontendDir = path_1.default.resolve(process.cwd(), 'frontend');
            if (env_1.ENV.NODE_ENV !== 'production') {
                try {
                    const vite = yield (0, vite_1.createServer)({
                        root: frontendDir,
                        server: { middlewareMode: true },
                        appType: 'spa',
                    });
                    app.use(vite.middlewares);
                    logger_1.logger.info('Vite dev middleware attached for frontend.', { root: frontendDir });
                }
                catch (err) {
                    logger_1.logger.warn('Vite dev middleware not loaded (running API standalone mode)', { error: err.message });
                }
            }
            else {
                const distPath = path_1.default.join(frontendDir, 'dist');
                app.use(express_1.default.static(distPath));
                app.get('*', (req, res) => {
                    res.sendFile(path_1.default.join(distPath, 'index.html'));
                });
            }
            // 4. Start Server
            const PORT = env_1.ENV.PORT;
            app.listen(PORT, '0.0.0.0', () => {
                console.log(`=========================================`);
                console.log(` REVORA Backend running on port ${PORT}  `);
                console.log(` Ready to optimize hotel revenue         `);
                console.log(` Database: SQLite (sql.js persistent)    `);
                console.log(`=========================================`);
            });
        }
        catch (err) {
            logger_1.logger.error('Failed to start REVORA server', { error: err.message, stack: err.stack });
            process.exit(1);
        }
    });
}
startServer();
