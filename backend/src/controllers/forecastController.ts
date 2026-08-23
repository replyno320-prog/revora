import { Response, NextFunction } from 'express';
import { forecastService } from '../services/forecastService';
import { AuthenticatedRequest } from '../middlewares/authMiddleware';

export const forecastController = {
  getForecast(req: AuthenticatedRequest, res: Response, next: NextFunction): void {
    try {
      const hotelId = req.params.id || req.tenantId!;
      const forecast = forecastService.getForecastByHotel(hotelId);
      res.json({ success: true, data: forecast });
    } catch (err) {
      next(err);
    }
  },
};
