import { Response, NextFunction } from 'express';
import { AuthenticatedRequest } from './authMiddleware';
import { AppError } from '../constants/errors';

export function tenantMiddleware(req: AuthenticatedRequest, res: Response, next: NextFunction): void {
  if (!req.user || !req.user.hotel_id) {
    throw new AppError('Tenant context missing from session.', 400, 'VALIDATION_ERROR');
  }

  // Derive tenantId directly from authenticated session, overriding any client param
  req.tenantId = req.user.hotel_id;
  next();
}
