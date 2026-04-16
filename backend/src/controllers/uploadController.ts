import { Request, Response } from 'express';
import { uploadToCloudinary } from '../services/cloudinaryService';
import fs from 'fs';

export async function uploadImage(req: Request, res: Response) {
  try {
    if (!req.file) {
      res.status(400).json({ error: 'No file uploaded' });
      return;
    }

    // Validate file type
    const allowedTypes = ['image/png', 'image/jpg', 'image/jpeg', 'image/webp'];
    if (!allowedTypes.includes(req.file.mimetype)) {
      fs.unlinkSync(req.file.path);
      res.status(400).json({ error: 'Invalid file type. Supported: PNG, JPG, JPEG, WEBP' });
      return;
    }

    // Validate file size (10MB)
    const maxSize = 10 * 1024 * 1024;
    if (req.file.size > maxSize) {
      fs.unlinkSync(req.file.path);
      res.status(400).json({ error: 'File size exceeds 10MB limit' });
      return;
    }

    // Upload to Cloudinary
    const result = await uploadToCloudinary(req.file.path);

    // Clean up temp file
    fs.unlinkSync(req.file.path);

    res.status(200).json({
      success: true,
      url: result.url,
      publicId: result.publicId,
    });
  } catch (error: any) {
    // Clean up temp file on error
    if (req.file && fs.existsSync(req.file.path)) {
      fs.unlinkSync(req.file.path);
    }
    res.status(500).json({ error: error.message || 'Upload failed' });
  }
}
