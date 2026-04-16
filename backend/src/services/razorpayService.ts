import Razorpay from 'razorpay';
import crypto from 'crypto';
import { assertRazorpayConfigured, env } from '../config/env';

function getRazorpayClient() {
  assertRazorpayConfigured();
  return new Razorpay({
    key_id: env.razorpayKeyId!,
    key_secret: env.razorpayKeySecret!,
  });
}

// Plan pricing in paise (INR × 100)
export const PLAN_PRICES: Record<string, { amount: number; credits: number; description: string }> = {
  pro_monthly: { amount: 49900, credits: 999999, description: 'Pro Monthly - Unlimited' },
  pro_yearly: { amount: 499900, credits: 999999, description: 'Pro Yearly - Unlimited' },
  business_monthly: { amount: 199900, credits: 999999, description: 'Business API Monthly' },
  credit_50: { amount: 19900, credits: 50, description: '50 Credit Pack' },
  credit_100: { amount: 34900, credits: 100, description: '100 Credit Pack' },
  credit_500: { amount: 149900, credits: 500, description: '500 Credit Pack' },
};

export async function createOrder(planKey: string, userId: string) {
  const plan = PLAN_PRICES[planKey];
  if (!plan) throw new Error('Invalid plan selected');

  const options = {
    amount: plan.amount,
    currency: 'INR',
    receipt: `rcpt_${userId}_${Date.now()}`,
    notes: {
      userId,
      planKey,
      credits: plan.credits.toString(),
    },
  };

  const razorpay = getRazorpayClient();
  const order = await razorpay.orders.create(options);
  return order;
}

export function verifyPaymentSignature(
  orderId: string,
  paymentId: string,
  signature: string
): boolean {
  const body = orderId + '|' + paymentId;
  const expectedSignature = crypto
    .createHmac('sha256', env.razorpayKeySecret || '')
    .update(body)
    .digest('hex');
  return expectedSignature === signature;
}

export function verifyWebhookSignature(body: string, signature: string): boolean {
  const expectedSignature = crypto
    .createHmac('sha256', env.razorpayWebhookSecret || '')
    .update(body)
    .digest('hex');
  return expectedSignature === signature;
}
