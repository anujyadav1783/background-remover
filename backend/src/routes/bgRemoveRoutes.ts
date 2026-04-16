import { Router } from 'express';
import { removeBackground } from '../controllers/bgRemoveController';
import { authMiddleware } from '../middleware/auth';
import { uploadLimiter } from '../middleware/rateLimiter';

const router = Router();

router.post('/', authMiddleware, uploadLimiter, removeBackground);

export default router;
