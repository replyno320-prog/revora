import { Request, Response, NextFunction } from 'express';
import { aiService } from '../services/aiService';
import { AppError } from '../constants/errors';

export const aiController = {
  async chat(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { message, context } = req.body || {};
      if (!message || typeof message !== 'string') {
        throw new AppError('Message is required.', 400, 'VALIDATION_ERROR');
      }

      const result = await aiService.processChat(message, context);
      res.json({
        success: true,
        reply: result.reply,
        source: result.source,
      });
    } catch (err) {
      next(err);
    }
  },

  async analyzeRoom(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { room, kpis } = req.body || {};
      const analysis = await aiService.analyzeRoom(room, kpis);
      res.json({
        success: true,
        analysis,
      });
    } catch (err) {
      next(err);
    }
  },
};
