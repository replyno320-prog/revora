import { Router } from 'express';
import { aiController } from '../controllers/aiController';

const router = Router();

router.post('/chat', aiController.chat);
router.post('/analyze-room', aiController.analyzeRoom);

export default router;
