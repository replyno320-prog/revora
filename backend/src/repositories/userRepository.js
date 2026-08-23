"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.userRepository = void 0;
const database_1 = require("../config/database");
exports.userRepository = {
    findByEmail(email) {
        const rows = (0, database_1.dbQuery)('SELECT * FROM users WHERE email = ? LIMIT 1', [email.toLowerCase().trim()]);
        return rows[0] || null;
    },
    findById(id) {
        const rows = (0, database_1.dbQuery)('SELECT * FROM users WHERE id = ? LIMIT 1', [id]);
        return rows[0] || null;
    },
    create(user) {
        (0, database_1.dbExecute)(`INSERT INTO users (id, email, password_hash, salt, name, role, hotel_id, hotel_name, avatar_url, provider, is_demo, created_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`, [
            user.id,
            user.email.toLowerCase().trim(),
            user.password_hash,
            user.salt,
            user.name,
            user.role,
            user.hotel_id,
            user.hotel_name,
            user.avatar_url || null,
            user.provider || 'corporate',
            user.is_demo ? 1 : 0,
            user.created_at,
        ]);
        return user;
    },
    update(id, updates) {
        var _a, _b, _c, _d, _e;
        const existing = this.findById(id);
        if (!existing)
            return null;
        const name = (_a = updates.name) !== null && _a !== void 0 ? _a : existing.name;
        const avatarUrl = (_c = (_b = updates.avatar_url) !== null && _b !== void 0 ? _b : existing.avatar_url) !== null && _c !== void 0 ? _c : null;
        const provider = (_e = (_d = updates.provider) !== null && _d !== void 0 ? _d : existing.provider) !== null && _e !== void 0 ? _e : 'corporate';
        (0, database_1.dbExecute)(`UPDATE users SET name = ?, avatar_url = ?, provider = ? WHERE id = ?`, [name, avatarUrl, provider, id]);
        return this.findById(id);
    },
};
