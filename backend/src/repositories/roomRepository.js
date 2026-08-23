"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.roomRepository = void 0;
const database_1 = require("../config/database");
exports.roomRepository = {
    findByHotelId(hotelId) {
        return (0, database_1.dbQuery)('SELECT * FROM room_types WHERE hotel_id = ? ORDER BY current_price DESC', [hotelId]);
    },
    findById(id, hotelId) {
        const rows = (0, database_1.dbQuery)('SELECT * FROM room_types WHERE id = ? AND hotel_id = ? LIMIT 1', [id, hotelId]);
        return rows[0] || null;
    },
    updateCurrentPrice(id, hotelId, price) {
        const now = new Date().toISOString().split('T')[0];
        (0, database_1.dbExecute)('UPDATE room_types SET current_price = ?, last_updated = ? WHERE id = ? AND hotel_id = ?', [price, now, id, hotelId]);
        return this.findById(id, hotelId);
    },
    applyAllRecommendedPrices(hotelId) {
        const now = new Date().toISOString().split('T')[0];
        (0, database_1.dbExecute)('UPDATE room_types SET current_price = recommended_price, last_updated = ? WHERE hotel_id = ?', [now, hotelId]);
        return this.findByHotelId(hotelId);
    },
};
