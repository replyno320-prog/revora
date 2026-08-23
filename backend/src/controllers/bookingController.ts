import { Response, NextFunction } from 'express';
import { bookingService } from '../services/bookingService';
import { AuthenticatedRequest } from '../middlewares/authMiddleware';

export const bookingController = {
  getBookings(req: AuthenticatedRequest, res: Response, next: NextFunction): void {
    try {
      const hotelId = req.params.id || req.tenantId!;
      const bookings = bookingService.getBookingsByHotel(hotelId);
      res.json({ success: true, data: bookings });
    } catch (err) {
      next(err);
    }
  },
};
