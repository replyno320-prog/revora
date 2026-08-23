"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.forecastService = exports.forecastRepository = void 0;
const database_1 = require("../config/database");
const Forecast_1 = require("../models/Forecast");
exports.forecastRepository = {
    findByHotelId(hotelId) {
        return (0, database_1.dbQuery)('SELECT * FROM demand_forecasts WHERE hotel_id = ? ORDER BY date ASC', [hotelId]);
    },
};
exports.forecastService = {
    getForecastByHotel(hotelId) {
        const rows = exports.forecastRepository.findByHotelId(hotelId);
        return rows.map(Forecast_1.toForecastDTO);
    },
};
