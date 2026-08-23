import { Router } from 'express';
import { taskController } from '../controllers/taskController';
import { authMiddleware } from '../middlewares/authMiddleware';

const router = Router();

router.get('/:id/tasks', authMiddleware, taskController.getTasks);
router.post('/:id/tasks', authMiddleware, taskController.createTask);
router.patch('/:id/tasks/:taskId', authMiddleware, taskController.toggleTask);

export default router;
