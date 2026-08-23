"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.hotelController = void 0;
const hotelService_1 = require("../services/hotelService");
exports.hotelController = {
    getHotels(req, res, next) {
        try {
            const hotels = hotelService_1.hotelService.getAllHotels();
            res.json({ success: true, data: hotels });
        }
        catch (err) {
            next(err);
        }
    },
    getHotelById(req, res, next) {
        try {
            const { id } = req.params;
            const hotel = hotelService_1.hotelService.getHotelById(id);
            res.json({ success: true, data: hotel });
        }
        catch (err) {
            next(err);
        }
    },
    getKPIs(req, res, next) {
        try {
            const { id } = req.params;
            const kpis = hotelService_1.hotelService.getHotelKPIs(id);
            res.json({ success: true, data: kpis });
        }
        catch (err) {
            next(err);
        }
    },
};
