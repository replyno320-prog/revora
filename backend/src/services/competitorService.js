"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.competitorService = exports.competitorRepository = void 0;
const database_1 = require("../config/database");
const Competitor_1 = require("../models/Competitor");
exports.competitorRepository = {
    findByHotelId(hotelId) {
        return (0, database_1.dbQuery)('SELECT * FROM competitor_properties WHERE hotel_id = ? ORDER BY distance_km ASC', [hotelId]);
    },
};
exports.competitorService = {
    getCompetitorsByHotel(hotelId) {
        const rows = exports.competitorRepository.findByHotelId(hotelId);
        return rows.map(Competitor_1.toCompetitorDTO);
    },
};
