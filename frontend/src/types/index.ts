export interface User {
  id: string;
  email: string;
  user_metadata?: {
    full_name?: string;
    avatar_url?: string;
  };
}

export interface UserCredits {
  credits_remaining: number;
  plan: 'free' | 'pro' | 'business' | 'credit_pack';
}

export interface ProcessedImage {
  id: string;
  original_url: string;
  processed_url: string;
  created_at: string;
}

export interface PaymentRecord {
  id: string;
  order_id: string;
  payment_id: string;
  amount: number;
  plan: string;
  status: string;
  created_at: string;
}

export interface DashboardData {
  credits: UserCredits;
  recentImages: ProcessedImage[];
  paymentHistory: PaymentRecord[];
}

export interface UploadResponse {
  success: boolean;
  url: string;
  publicId: string;
}

export interface BgRemoveResponse {
  success: boolean;
  originalUrl: string;
  processedUrl: string;
  message?: string;
}

export interface PaymentOrderResponse {
  success: boolean;
  orderId: string;
  amount: number;
  currency: string;
  planKey: string;
  description: string;
  keyId: string;
}

export interface PricingPlan {
  id: string;
  name: string;
  price: string;
  period?: string;
  credits: string;
  features: string[];
  popular?: boolean;
  planKey?: string;
}
