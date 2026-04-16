import { Request, Response } from 'express';
import { triggerBgRemoval } from '../services/n8nService';
import { deductCredit, saveImageRecord } from '../services/supabaseService';

export async function removeBackground(req: Request, res: Response) {
  try {
    const { imageUrl } = req.body;
    const userId = req.user?.id;

    if (!imageUrl) {
      res.status(400).json({ error: 'imageUrl is required' });
      return;
    }

    if (!userId) {
      res.status(401).json({ error: 'User not authenticated' });
      return;
    }

    // Deduct credit (throws if no credits left)
    await deductCredit(userId);

    // Trigger background removal via n8n
    const result = await triggerBgRemoval(imageUrl);

    if (!result.success) {
      res.status(500).json({ error: 'Background removal failed' });
      return;
    }

    // Save image record
    await saveImageRecord(userId, imageUrl, result.processedImageUrl);

    res.status(200).json({
      success: true,
      originalUrl: imageUrl,
      processedUrl: result.processedImageUrl,
      message: result.message,
    });
  } catch (error: any) {
    res.status(error.message?.includes('No credits') ? 402 : 500).json({
      error: error.message || 'Background removal failed',
    });
  }
}
