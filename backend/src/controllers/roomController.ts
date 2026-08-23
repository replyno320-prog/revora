import { Response, NextFunction } from 'express';
import { roomService } from '../services/roomService';
import { AuthenticatedRequest } from '../middlewares/authMiddleware';

export const roomController = {
  getRooms(req: AuthenticatedRequest, res: Response, next: NextFunction): void {
    try {
      const hotelId = req.params.id || req.tenantId!;
      const rooms = roomService.getRoomsByHotel(hotelId);
      res.json({ success: true, data: rooms });
    } catch (err) {
      next(err);
    }
  },

  applySinglePrice(req: AuthenticatedRequest, res: Response, next: NextFunction): void {
    try {
      const hotelId = req.params.id || req.tenantId!;
      const { roomId } = req.params;
      const room = roomService.applySingleRoomPrice(roomId, hotelId);
      res.json({
        success: true,
        message: `Successfully applied AI recommendation for ${room.name}`,
        data: room,
      });
    } catch (err) {
      next(err);
    }
  },

  applyAllPrices(req: AuthenticatedRequest, res: Response, next: NextFunction): void {
    try {
      const hotelId = req.params.id || req.tenantId!;
      const rooms = roomService.applyAllPrices(hotelId);
      res.json({
        success: true,
        message: 'Successfully applied AI recommendations across all room categories',
        data: rooms,
      });
    } catch (err) {
      next(err);
    }
  },
};
