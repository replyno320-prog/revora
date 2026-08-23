"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.competitorController = void 0;
const competitorService_1 = require("../services/competitorService");
exports.competitorController = {
    getCompetitors(req, res, next) {
        try {
            const hotelId = req.params.id || req.tenantId;
            const competitors = competitorService_1.competitorService.getCompetitorsByHotel(hotelId);
            res.json({ success: true, data: competitors });
        }
        catch (err) {
            next(err);
        }
    },
};
