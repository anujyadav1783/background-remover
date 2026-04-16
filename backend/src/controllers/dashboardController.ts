import { Request, Response } from 'express';
import {
  getUserCredits,
  getUserImages,
  getPaymentHistory,
} from '../services/supabaseService';

export async function getDashboard(req: Request, res: Response) {
  try {
    const userId = req.user?.id;
    if (!userId) {
      res.status(401).json({ error: 'User not authenticated' });
      return;
    }

    const [credits, images, payments] = await Promise.all([
      getUserCredits(userId),
      getUserImages(userId),
      getPaymentHistory(userId),
    ]);

    res.status(200).json({
      success: true,
      data: {
        credits: {
          remaining: credits.credits_remaining,
          plan: credits.plan,
        },
        recentImages: images,
        paymentHistory: payments,
      },
    });
  } catch (error: any) {
    res.status(500).json({ error: error.message || 'Failed to fetch dashboard data' });
  }
}
