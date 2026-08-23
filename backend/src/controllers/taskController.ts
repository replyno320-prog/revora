import { Response, NextFunction } from 'express';
import { taskService } from '../services/taskService';
import { AuthenticatedRequest } from '../middlewares/authMiddleware';

export const taskController = {
  getTasks(req: AuthenticatedRequest, res: Response, next: NextFunction): void {
    try {
      const hotelId = req.params.id || req.tenantId!;
      const tasks = taskService.getTasksByHotel(hotelId);
      res.json({ success: true, data: tasks });
    } catch (err) {
      next(err);
    }
  },

  createTask(req: AuthenticatedRequest, res: Response, next: NextFunction): void {
    try {
      const hotelId = req.params.id || req.tenantId!;
      const task = taskService.createTask(hotelId, req.body);
      res.status(201).json({ success: true, data: task });
    } catch (err) {
      next(err);
    }
  },

  toggleTask(req: AuthenticatedRequest, res: Response, next: NextFunction): void {
    try {
      const hotelId = req.params.id || req.tenantId!;
      const { taskId } = req.params;
      const { completed } = req.body;
      const task = taskService.toggleTask(taskId, hotelId, Boolean(completed));
      res.json({ success: true, data: task });
    } catch (err) {
      next(err);
    }
  },
};
