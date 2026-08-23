import { Router } from 'express';
import { roomController } from '../controllers/roomController';
import { authMiddleware } from '../middlewares/authMiddleware';
import { requireRole } from '../middlewares/roleMiddleware';

const router = Router();

router.get('/:id/rooms', authMiddleware, roomController.getRooms);
router.post('/:id/rooms/:roomId/apply-price', authMiddleware, requireRole('owner', 'revenue_manager', 'admin'), roomController.applySinglePrice);
router.post('/:id/rooms/apply-all', authMiddleware, requireRole('owner', 'revenue_manager', 'admin'), roomController.applyAllPrices);

export default router;
