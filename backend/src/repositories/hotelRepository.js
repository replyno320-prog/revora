"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.hotelRepository = void 0;
const database_1 = require("../config/database");
exports.hotelRepository = {
    findAll() {
        return (0, database_1.dbQuery)('SELECT * FROM hotels ORDER BY name ASC');
    },
    findById(id) {
        const rows = (0, database_1.dbQuery)('SELECT * FROM hotels WHERE id = ? LIMIT 1', [id]);
        return rows[0] || null;
    },
};
