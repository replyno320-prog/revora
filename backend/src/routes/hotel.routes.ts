import { Router } from 'express';
import { hotelController } from '../controllers/hotelController';
import { authMiddleware } from '../middlewares/authMiddleware';

const router = Router();

router.get('/', authMiddleware, hotelController.getHotels);
router.get('/:id', authMiddleware, hotelController.getHotelById);
router.get('/:id/kpis', authMiddleware, hotelController.getKPIs);

export default router;
