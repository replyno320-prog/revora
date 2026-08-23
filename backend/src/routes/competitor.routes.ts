import { Router } from 'express';
import { competitorController } from '../controllers/competitorController';
import { authMiddleware } from '../middlewares/authMiddleware';

const router = Router();

router.get('/:id/competitors', authMiddleware, competitorController.getCompetitors);

export default router;
