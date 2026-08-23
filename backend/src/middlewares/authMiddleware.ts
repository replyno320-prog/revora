import { Request, Response, NextFunction } from 'express';
import { sessionRepository } from '../repositories/sessionRepository';
import { AppError } from '../constants/errors';
import { UserEntity } from '../models/User';

export interface AuthenticatedRequest extends Request {
  user?: UserEntity;
  tenantId?: string;
}

export function authMiddleware(req: AuthenticatedRequest, res: Response, next: NextFunction): void {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    throw new AppError('Authentication required. Please log in.', 401, 'UNAUTHORIZED');
  }

  const token = authHeader.split(' ')[1];
  const user = sessionRepository.findUserByToken(token);

  if (!user) {
    throw new AppError('Invalid or expired session. Please log in again.', 401, 'INVALID_SESSION');
  }

  req.user = user;
  req.tenantId = user.hotel_id;
  next();
}
