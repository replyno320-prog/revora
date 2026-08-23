"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.bookingService = exports.bookingRepository = void 0;
const database_1 = require("../config/database");
const Booking_1 = require("../models/Booking");
exports.bookingRepository = {
    findByHotelId(hotelId) {
        return (0, database_1.dbQuery)('SELECT * FROM bookings WHERE hotel_id = ? ORDER BY check_in DESC', [hotelId]);
    },
};
exports.bookingService = {
    getBookingsByHotel(hotelId) {
        const rows = exports.bookingRepository.findByHotelId(hotelId);
        return rows.map(Booking_1.toBookingDTO);
    },
};
