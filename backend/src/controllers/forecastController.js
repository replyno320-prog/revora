"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.forecastController = void 0;
const forecastService_1 = require("../services/forecastService");
exports.forecastController = {
    getForecast(req, res, next) {
        try {
            const hotelId = req.params.id || req.tenantId;
            const forecast = forecastService_1.forecastService.getForecastByHotel(hotelId);
            res.json({ success: true, data: forecast });
        }
        catch (err) {
            next(err);
        }
    },
};
