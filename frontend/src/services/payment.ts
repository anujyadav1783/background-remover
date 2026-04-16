import api from './api';
import type { PaymentOrderResponse } from '../types';

interface RazorpaySuccessResponse {
  razorpay_order_id: string;
  razorpay_payment_id: string;
  razorpay_signature: string;
}

type RazorpayHandler = (response: RazorpaySuccessResponse) => void;

interface RazorpayOptions {
  key: string | undefined;
  amount: number;
  currency: string;
  name: string;
  description?: string;
  order_id: string;
  prefill?: {
    email?: string;
  };
  theme?: {
    color?: string;
  };
  handler: RazorpayHandler;
  modal?: {
    ondismiss?: () => void;
  };
}

interface RazorpayInstance {
  open: () => void;
}

interface RazorpayConstructor {
  new (options: RazorpayOptions): RazorpayInstance;
}

declare global {
  interface Window {
    Razorpay?: RazorpayConstructor;
  }
}

export async function createOrder(planKey: string): Promise<PaymentOrderResponse> {
  const response = await api.post('/payment/create-order', { planKey });
  return response.data;
}

export async function verifyPayment(data: {
  razorpay_order_id: string;
  razorpay_payment_id: string;
  razorpay_signature: string;
  planKey: string;
}) {
  const response = await api.post('/payment/verify', data);
  return response.data;
}

export function loadRazorpayScript(): Promise<boolean> {
  return new Promise((resolve) => {
    if (window.Razorpay) {
      resolve(true);
      return;
    }
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
}

export async function initiatePayment(
  planKey: string,
  userEmail: string,
  onSuccess: () => void,
  onFailure: (error: string) => void
) {
  try {
    const scriptLoaded = await loadRazorpayScript();
    if (!scriptLoaded) {
      onFailure('Failed to load Razorpay SDK');
      return;
    }

    const orderData = await createOrder(planKey);

    const options: RazorpayOptions = {
      key: orderData.keyId,
      amount: orderData.amount,
      currency: orderData.currency,
      name: 'OneClickBG',
      description: orderData.description,
      order_id: orderData.orderId,
      prefill: {
        email: userEmail,
      },
      theme: {
        color: '#1E40AF',
      },
      handler: async function (response) {
        try {
          await verifyPayment({
            razorpay_order_id: response.razorpay_order_id,
            razorpay_payment_id: response.razorpay_payment_id,
            razorpay_signature: response.razorpay_signature,
            planKey,
          });
          onSuccess();
        } catch {
          onFailure('Payment verification failed');
        }
      },
      modal: {
        ondismiss: () => {
          onFailure('Payment cancelled');
        },
      },
    };

    if (!window.Razorpay) {
      onFailure('Razorpay SDK not available');
      return;
    }

    const rzp = new window.Razorpay(options);
    rzp.open();
  } catch (error: unknown) {
    const maybeResponseError =
      typeof error === 'object' && error !== null && 'response' in error
        ? (error as { response?: { data?: { error?: string } } }).response?.data?.error
        : undefined;
    onFailure(maybeResponseError || (error instanceof Error ? error.message : 'Payment failed'));
  }
}
