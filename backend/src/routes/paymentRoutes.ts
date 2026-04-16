import { Router } from 'express';
import { createPaymentOrder, verifyPayment, handleWebhook } from '../controllers/paymentController';
import { authMiddleware } from '../middleware/auth';
import { apiLimiter } from '../middleware/rateLimiter';

const router = Router();

router.post('/create-order', authMiddleware, apiLimiter, createPaymentOrder);
router.post('/verify', authMiddleware, apiLimiter, verifyPayment);
router.post('/webhook', handleWebhook); // No auth — Razorpay sends this directly

export default router;
