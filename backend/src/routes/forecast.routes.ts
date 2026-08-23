import { Router } from 'express';
import { forecastController } from '../controllers/forecastController';
import { authMiddleware } from '../middlewares/authMiddleware';

const router = Router();

router.get('/:id/forecast', authMiddleware, forecastController.getForecast);

export default router;
