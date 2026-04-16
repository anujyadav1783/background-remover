import { createClient } from '@supabase/supabase-js';
import { env } from '../config/env';

// Service role client for backend operations
export const supabase = createClient(env.supabaseUrl, env.supabaseServiceRoleKey);

// Verify a user's JWT token
export async function verifyUserToken(token: string) {
  const { data, error } = await supabase.auth.getUser(token);
  if (error) throw new Error('Invalid or expired token');
  return data.user;
}

// Get user credits
export async function getUserCredits(userId: string) {
  const { data, error } = await supabase
    .from('user_credits')
    .select('*')
    .eq('user_id', userId)
    .single();

  if (error && error.code === 'PGRST116') {
    // No record found, create default
    const { data: newData, error: insertError } = await supabase
      .from('user_credits')
      .insert({ user_id: userId, credits_remaining: 5, plan: 'free' })
      .select()
      .single();
    if (insertError) throw insertError;
    return newData;
  }
  if (error) throw error;
  return data;
}

// Deduct one credit
export async function deductCredit(userId: string) {
  const credits = await getUserCredits(userId);
  
  if (credits.plan === 'free' || credits.plan === 'credit_pack') {
    if (credits.credits_remaining <= 0) {
      throw new Error('No credits remaining. Please upgrade your plan.');
    }
    const { error } = await supabase
      .from('user_credits')
      .update({ credits_remaining: credits.credits_remaining - 1 })
      .eq('user_id', userId);
    if (error) throw error;
  }
  // Pro and Business plans have unlimited credits — no deduction needed
}

// Add credits to user
export async function addCredits(userId: string, amount: number) {
  const credits = await getUserCredits(userId);
  const { error } = await supabase
    .from('user_credits')
    .update({ credits_remaining: credits.credits_remaining + amount })
    .eq('user_id', userId);
  if (error) throw error;
}

// Update user plan
export async function updateUserPlan(userId: string, plan: string, credits?: number) {
  const updateData: any = { plan };
  if (credits !== undefined) {
    updateData.credits_remaining = credits;
  }
  if (plan === 'pro' || plan === 'business') {
    updateData.credits_remaining = 999999; // Unlimited
  }
  const { error } = await supabase
    .from('user_credits')
    .upsert({ user_id: userId, ...updateData })
    .eq('user_id', userId);
  if (error) throw error;
}

// Save processed image record
export async function saveImageRecord(
  userId: string,
  originalUrl: string,
  processedUrl: string
) {
  const { error } = await supabase.from('processed_images').insert({
    user_id: userId,
    original_url: originalUrl,
    processed_url: processedUrl,
  });
  if (error) throw error;
}

// Get user's recent images
export async function getUserImages(userId: string, limit: number = 20) {
  const { data, error } = await supabase
    .from('processed_images')
    .select('*')
    .eq('user_id', userId)
    .order('created_at', { ascending: false })
    .limit(limit);
  if (error) throw error;
  return data;
}

// Save payment record
export async function savePaymentRecord(
  userId: string,
  orderId: string,
  paymentId: string,
  amount: number,
  plan: string,
  status: string
) {
  const { error } = await supabase.from('payments').insert({
    user_id: userId,
    order_id: orderId,
    payment_id: paymentId,
    amount,
    plan,
    status,
  });
  if (error) throw error;
}

// Get user payment history
export async function getPaymentHistory(userId: string) {
  const { data, error } = await supabase
    .from('payments')
    .select('*')
    .eq('user_id', userId)
    .order('created_at', { ascending: false });
  if (error) throw error;
  return data;
}
