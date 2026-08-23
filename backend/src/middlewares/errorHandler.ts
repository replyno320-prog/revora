import { Request, Response, NextFunction } from 'express';
import { AppError } from '../constants/errors';
import { logger } from '../config/logger';

export function errorHandler(
  err: Error | AppError,
  req: Request,
  res: Response,
  _next: NextFunction
): void {
  if (err instanceof AppError) {
    logger.warn(`AppError [${err.code}]: ${err.message}`, { path: req.path });
    res.status(err.statusCode).json({
      success: false,
      message: err.message,
      code: err.code,
      ...(err.errors ? { errors: err.errors } : {}),
    });
    return;
  }

  logger.error(`Unhandled Error: ${err.message}`, { stack: err.stack, path: req.path });

  res.status(500).json({
    success: false,
    message: 'An unexpected internal server error occurred.',
    code: 'INTERNAL_ERROR',
  });
}
