"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.bookingController = void 0;
const bookingService_1 = require("../services/bookingService");
exports.bookingController = {
    getBookings(req, res, next) {
        try {
            const hotelId = req.params.id || req.tenantId;
            const bookings = bookingService_1.bookingService.getBookingsByHotel(hotelId);
            res.json({ success: true, data: bookings });
        }
        catch (err) {
            next(err);
        }
    },
};
