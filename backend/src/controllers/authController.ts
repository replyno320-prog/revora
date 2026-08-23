import { Request, Response, NextFunction } from 'express';
import { authService } from '../services/authService';
import { validateLoginInput, validateRegisterInput } from '../validators/authValidator';
import { AuthenticatedRequest } from '../middlewares/authMiddleware';
import { toUserDTO } from '../models/User';

export const authController = {
  login(req: Request, res: Response, next: NextFunction): void {
    try {
      const { email, password } = validateLoginInput(req.body);
      const result = authService.login(email, password);
      res.json({
        success: true,
        message: 'Authentication successful',
        token: result.token,
        user: result.user,
      });
    } catch (err) {
      next(err);
    }
  },

  register(req: Request, res: Response, next: NextFunction): void {
    try {
      const validated = validateRegisterInput(req.body);
      const result = authService.register(validated);
      res.status(201).json({
        success: true,
        message: 'User registered successfully',
        token: result.token,
        user: result.user,
      });
    } catch (err) {
      next(err);
    }
  },

  googleAuth(req: Request, res: Response, next: NextFunction): void {
    try {
      const result = authService.googleAuth(req.body);
      res.json({
        success: true,
        message: 'Google authentication successful',
        token: result.token,
        user: result.user,
      });
    } catch (err) {
      next(err);
    }
  },

  me(req: AuthenticatedRequest, res: Response): void {
    res.json({
      success: true,
      user: toUserDTO(req.user!),
    });
  },

  logout(req: Request, res: Response): void {
    const authHeader = req.headers.authorization;
    if (authHeader && authHeader.startsWith('Bearer ')) {
      const token = authHeader.split(' ')[1];
      authService.logout(token);
    }
    res.json({ success: true, message: 'Logged out successfully' });
  },
};
