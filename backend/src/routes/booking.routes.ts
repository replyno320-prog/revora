import { Router } from 'express';
import { bookingController } from '../controllers/bookingController';
import { authMiddleware } from '../middlewares/authMiddleware';

const router = Router();

router.get('/:id/bookings', authMiddleware, bookingController.getBookings);

export default router;
