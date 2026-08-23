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
exports.getDatabase = getDatabase;
exports.saveDatabase = saveDatabase;
exports.dbQuery = dbQuery;
exports.dbExecute = dbExecute;
exports.dbRunTransaction = dbRunTransaction;
const fs_1 = __importDefault(require("fs"));
const path_1 = __importDefault(require("path"));
const sql_js_1 = __importDefault(require("sql.js"));
const env_1 = require("./env");
const logger_1 = require("./logger");
let dbInstance = null;
const dbFilePath = path_1.default.resolve(env_1.ENV.DATABASE_PATH);
function getDatabase() {
    return __awaiter(this, void 0, void 0, function* () {
        if (dbInstance)
            return dbInstance;
        const SQL = yield (0, sql_js_1.default)();
        const dir = path_1.default.dirname(dbFilePath);
        if (!fs_1.default.existsSync(dir)) {
            fs_1.default.mkdirSync(dir, { recursive: true });
        }
        if (fs_1.default.existsSync(dbFilePath)) {
            const fileBuffer = fs_1.default.readFileSync(dbFilePath);
            dbInstance = new SQL.Database(fileBuffer);
            logger_1.logger.info('Loaded existing SQLite database from file', { path: dbFilePath });
        }
        else {
            dbInstance = new SQL.Database();
            logger_1.logger.info('Created new in-memory SQLite database', { path: dbFilePath });
        }
        return dbInstance;
    });
}
function saveDatabase() {
    if (!dbInstance)
        return;
    try {
        const data = dbInstance.export();
        const buffer = Buffer.from(data);
        const dir = path_1.default.dirname(dbFilePath);
        if (!fs_1.default.existsSync(dir)) {
            fs_1.default.mkdirSync(dir, { recursive: true });
        }
        fs_1.default.writeFileSync(dbFilePath, buffer);
    }
    catch (err) {
        logger_1.logger.error('Failed to save database to disk', { error: err.message });
    }
}
// Helper utility for executing queries with parameters
function dbQuery(sql, params = []) {
    if (!dbInstance)
        throw new Error('Database not initialized');
    const stmt = dbInstance.prepare(sql);
    stmt.bind(params);
    const results = [];
    while (stmt.step()) {
        results.push(stmt.getAsObject());
    }
    stmt.free();
    return results;
}
function dbExecute(sql, params = []) {
    if (!dbInstance)
        throw new Error('Database not initialized');
    dbInstance.run(sql, params);
    saveDatabase();
}
function dbRunTransaction(statements) {
    if (!dbInstance)
        throw new Error('Database not initialized');
    dbInstance.run('BEGIN TRANSACTION;');
    try {
        for (const stmt of statements) {
            dbInstance.run(stmt.sql, stmt.params || []);
        }
        dbInstance.run('COMMIT;');
        saveDatabase();
    }
    catch (err) {
        dbInstance.run('ROLLBACK;');
        throw err;
    }
}
