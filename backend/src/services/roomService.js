"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.roomService = void 0;
const roomRepository_1 = require("../repositories/roomRepository");
const Room_1 = require("../models/Room");
const errors_1 = require("../constants/errors");
exports.roomService = {
    getRoomsByHotel(hotelId) {
        const rooms = roomRepository_1.roomRepository.findByHotelId(hotelId);
        return rooms.map(Room_1.toRoomDTO);
    },
    applySingleRoomPrice(roomId, hotelId) {
        const room = roomRepository_1.roomRepository.findById(roomId, hotelId);
        if (!room) {
            throw new errors_1.AppError(`Room '${roomId}' not found for property '${hotelId}'.`, 404, 'NOT_FOUND');
        }
        const updated = roomRepository_1.roomRepository.updateCurrentPrice(roomId, hotelId, room.recommended_price);
        if (!updated) {
            throw new errors_1.AppError('Failed to update room price.', 500, 'INTERNAL_ERROR');
        }
        return (0, Room_1.toRoomDTO)(updated);
    },
    applyAllPrices(hotelId) {
        const updated = roomRepository_1.roomRepository.applyAllRecommendedPrices(hotelId);
        return updated.map(Room_1.toRoomDTO);
    },
};
