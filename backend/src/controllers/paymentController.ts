import { Request, Response } from 'express';
import {
  createOrder,
  verifyPaymentSignature,
  verifyWebhookSignature,
  PLAN_PRICES,
} from '../services/razorpayService';
import { env } from '../config/env';
import {
  addCredits,
  updateUserPlan,
  savePaymentRecord,
} from '../services/supabaseService';

export async function createPaymentOrder(req: Request, res: Response) {
  try {
    const { planKey } = req.body;
    const userId = req.user?.id;

    if (!userId) {
      res.status(401).json({ error: 'User not authenticated' });
      return;
    }

    if (!planKey || !PLAN_PRICES[planKey]) {
      res.status(400).json({ error: 'Invalid plan selected' });
      return;
    }

    const order = await createOrder(planKey, userId);
    const plan = PLAN_PRICES[planKey];

    res.status(200).json({
      success: true,
      orderId: order.id,
      amount: order.amount,
      currency: order.currency,
      planKey,
      description: plan.description,
      keyId: env.razorpayKeyId,
    });
  } catch (error: any) {
    res.status(500).json({ error: error.message || 'Failed to create order' });
  }
}

export async function verifyPayment(req: Request, res: Response) {
  try {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature, planKey } = req.body;
    const userId = req.user?.id;

    if (!userId) {
      res.status(401).json({ error: 'User not authenticated' });
      return;
    }

    if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
      res.status(400).json({ error: 'Missing payment verification data' });
      return;
    }

    // HMAC SHA256 verification
    const isValid = verifyPaymentSignature(
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature
    );

    if (!isValid) {
      res.status(400).json({ error: 'Invalid payment signature' });
      return;
    }

    const plan = PLAN_PRICES[planKey];
    if (!plan) {
      res.status(400).json({ error: 'Invalid plan' });
      return;
    }

    // Update user plan/credits
    if (planKey.startsWith('credit_')) {
      await addCredits(userId, plan.credits);
    } else {
      await updateUserPlan(userId, planKey.replace('_monthly', '').replace('_yearly', ''));
    }

    // Save payment record
    await savePaymentRecord(
      userId,
      razorpay_order_id,
      razorpay_payment_id,
      plan.amount / 100,
      planKey,
      'captured'
    );

    res.status(200).json({
      success: true,
      message: 'Payment verified and plan updated successfully',
    });
  } catch (error: any) {
    res.status(500).json({ error: error.message || 'Payment verification failed' });
  }
}

export async function handleWebhook(req: Request, res: Response) {
  try {
    const signature = req.headers['x-razorpay-signature'] as string;
    const rawBody = (req as any).rawBody as Buffer | undefined;
    const body = rawBody ? rawBody.toString('utf8') : JSON.stringify(req.body);

    if (!signature || !verifyWebhookSignature(body, signature)) {
      res.status(400).json({ error: 'Invalid webhook signature' });
      return;
    }

    const event = typeof req.body === 'object' && req.body !== null ? req.body : JSON.parse(body);

    if (event.event === 'payment.captured') {
      const payment = event.payload.payment.entity;
      const userId = payment.notes?.userId;
      const planKey = payment.notes?.planKey;

      if (userId && planKey) {
        const plan = PLAN_PRICES[planKey];
        if (plan) {
          if (planKey.startsWith('credit_')) {
            await addCredits(userId, plan.credits);
          } else {
            await updateUserPlan(userId, planKey.replace('_monthly', '').replace('_yearly', ''));
          }
        }
      }
    }

    res.status(200).json({ status: 'ok' });
  } catch (error: any) {
    console.error('Webhook error:', error);
    res.status(500).json({ error: 'Webhook processing failed' });
  }
}
