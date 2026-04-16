import axios from 'axios';
import { env } from '../config/env';

const N8N_WEBHOOK_URL = env.n8nWebhookUrl;

export interface BgRemoveResult {
  success: boolean;
  processedImageUrl: string;
  message?: string;
}

/**
 * Send image URL to n8n webhook for background removal.
 * The n8n workflow should:
 * 1. Receive the image URL
 * 2. Call a BG removal AI API (Remove.bg, Clipdrop, PhotoRoom, etc.)
 * 3. Return the processed image URL
 */
export async function triggerBgRemoval(imageUrl: string): Promise<BgRemoveResult> {
  try {
    const response = await axios.post(
      N8N_WEBHOOK_URL,
      {
        imageUrl,
        timestamp: new Date().toISOString(),
      },
      {
        headers: { 'Content-Type': 'application/json' },
        timeout: 60000, // 60 second timeout for AI processing
      }
    );

    // n8n should return { processedImageUrl: "https://..." }
    if (response.data && response.data.processedImageUrl) {
      return {
        success: true,
        processedImageUrl: response.data.processedImageUrl,
      };
    }

    throw new Error('Invalid response from background removal service');
  } catch (error: any) {
    // If n8n is not configured, return a demo response for development
    if (!N8N_WEBHOOK_URL || N8N_WEBHOOK_URL === '') {
      console.warn('⚠️  N8N_WEBHOOK_URL not configured. Returning original image as demo.');
      return {
        success: true,
        processedImageUrl: imageUrl,
        message: 'Demo mode: n8n webhook not configured',
      };
    }

    throw new Error(
      error.response?.data?.message || error.message || 'Background removal failed'
    );
  }
}
