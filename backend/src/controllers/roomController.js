"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.roomController = void 0;
const roomService_1 = require("../services/roomService");
exports.roomController = {
    getRooms(req, res, next) {
        try {
            const hotelId = req.params.id || req.tenantId;
            const rooms = roomService_1.roomService.getRoomsByHotel(hotelId);
            res.json({ success: true, data: rooms });
        }
        catch (err) {
            next(err);
        }
    },
    applySinglePrice(req, res, next) {
        try {
            const hotelId = req.params.id || req.tenantId;
            const { roomId } = req.params;
            const room = roomService_1.roomService.applySingleRoomPrice(roomId, hotelId);
            res.json({
                success: true,
                message: `Successfully applied AI recommendation for ${room.name}`,
                data: room,
            });
        }
        catch (err) {
            next(err);
        }
    },
    applyAllPrices(req, res, next) {
        try {
            const hotelId = req.params.id || req.tenantId;
            const rooms = roomService_1.roomService.applyAllPrices(hotelId);
            res.json({
                success: true,
                message: 'Successfully applied AI recommendations across all room categories',
                data: rooms,
            });
        }
        catch (err) {
            next(err);
        }
    },
};
