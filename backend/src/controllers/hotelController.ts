import { Request, Response, NextFunction } from 'express';
import { hotelService } from '../services/hotelService';

export const hotelController = {
  getHotels(req: Request, res: Response, next: NextFunction): void {
    try {
      const hotels = hotelService.getAllHotels();
      res.json({ success: true, data: hotels });
    } catch (err) {
      next(err);
    }
  },

  getHotelById(req: Request, res: Response, next: NextFunction): void {
    try {
      const { id } = req.params;
      const hotel = hotelService.getHotelById(id);
      res.json({ success: true, data: hotel });
    } catch (err) {
      next(err);
    }
  },

  getKPIs(req: Request, res: Response, next: NextFunction): void {
    try {
      const { id } = req.params;
      const kpis = hotelService.getHotelKPIs(id);
      res.json({ success: true, data: kpis });
    } catch (err) {
      next(err);
    }
  },
};
