"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.sessionRepository = void 0;
const database_1 = require("../config/database");
exports.sessionRepository = {
    createSession(token, userId, durationDays = 7) {
        const now = new Date();
        const expires = new Date(now.getTime() + durationDays * 24 * 60 * 60 * 1000);
        (0, database_1.dbExecute)(`INSERT INTO sessions (token, user_id, created_at, expires_at) VALUES (?, ?, ?, ?)`, [token, userId, now.toISOString(), expires.toISOString()]);
    },
    findUserByToken(token) {
        const sql = `
      SELECT u.* FROM users u
      JOIN sessions s ON u.id = s.user_id
      WHERE s.token = ? AND s.expires_at > ?
      LIMIT 1
    `;
        const rows = (0, database_1.dbQuery)(sql, [token, new Date().toISOString()]);
        return rows[0] || null;
    },
    deleteSession(token) {
        (0, database_1.dbExecute)(`DELETE FROM sessions WHERE token = ?`, [token]);
    },
};
