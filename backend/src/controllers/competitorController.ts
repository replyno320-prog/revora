import { Response, NextFunction } from 'express';
import { competitorService } from '../services/competitorService';
import { AuthenticatedRequest } from '../middlewares/authMiddleware';

export const competitorController = {
  getCompetitors(req: AuthenticatedRequest, res: Response, next: NextFunction): void {
    try {
      const hotelId = req.params.id || req.tenantId!;
      const competitors = competitorService.getCompetitorsByHotel(hotelId);
      res.json({ success: true, data: competitors });
    } catch (err) {
      next(err);
    }
  },
};
