import dotenv from 'dotenv';

dotenv.config();

type EnvKey =
  | 'PORT'
  | 'NODE_ENV'
  | 'FRONTEND_URL'
  | 'SUPABASE_URL'
  | 'SUPABASE_SERVICE_ROLE_KEY'
  | 'CLOUDINARY_CLOUD_NAME'
  | 'CLOUDINARY_API_KEY'
  | 'CLOUDINARY_API_SECRET'
  | 'N8N_WEBHOOK_URL'
  | 'RAZORPAY_KEY_ID'
  | 'RAZORPAY_KEY_SECRET'
  | 'RAZORPAY_WEBHOOK_SECRET';

function readEnv(key: EnvKey): string | undefined {
  const v = process.env[key];
  if (v === undefined) return undefined;
  const trimmed = v.trim();
  return trimmed.length ? trimmed : undefined;
}

function requireEnv(key: EnvKey): string {
  const v = readEnv(key);
  if (!v) throw new Error(`Missing required environment variable: ${key}`);
  return v;
}

export const env = {
  nodeEnv: readEnv('NODE_ENV') ?? 'development',
  port: Number(readEnv('PORT') ?? 5000),
  frontendUrl: readEnv('FRONTEND_URL') ?? 'http://localhost:5173',

  supabaseUrl: requireEnv('SUPABASE_URL'),
  supabaseServiceRoleKey: requireEnv('SUPABASE_SERVICE_ROLE_KEY'),

  cloudinaryCloudName: readEnv('CLOUDINARY_CLOUD_NAME'),
  cloudinaryApiKey: readEnv('CLOUDINARY_API_KEY'),
  cloudinaryApiSecret: readEnv('CLOUDINARY_API_SECRET'),

  n8nWebhookUrl: readEnv('N8N_WEBHOOK_URL') ?? '',

  razorpayKeyId: readEnv('RAZORPAY_KEY_ID'),
  razorpayKeySecret: readEnv('RAZORPAY_KEY_SECRET'),
  razorpayWebhookSecret: readEnv('RAZORPAY_WEBHOOK_SECRET'),
} as const;

export function assertCloudinaryConfigured() {
  if (!env.cloudinaryCloudName || !env.cloudinaryApiKey || !env.cloudinaryApiSecret) {
    throw new Error(
      'Cloudinary is not configured. Set CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, CLOUDINARY_API_SECRET'
    );
  }
}

export function assertRazorpayConfigured() {
  if (!env.razorpayKeyId || !env.razorpayKeySecret) {
    throw new Error('Razorpay is not configured. Set RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET');
  }
}

