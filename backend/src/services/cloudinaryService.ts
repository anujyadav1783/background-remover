import { v2 as cloudinary } from 'cloudinary';
import { assertCloudinaryConfigured, env } from '../config/env';

cloudinary.config({
  cloud_name: env.cloudinaryCloudName,
  api_key: env.cloudinaryApiKey,
  api_secret: env.cloudinaryApiSecret,
  secure: true,
});

export async function uploadToCloudinary(
  filePath: string,
  folder: string = 'oneclickbg/uploads'
): Promise<{ url: string; publicId: string }> {
  assertCloudinaryConfigured();
  const result = await cloudinary.uploader.upload(filePath, {
    folder,
    resource_type: 'image',
  });

  return {
    url: result.secure_url,
    publicId: result.public_id,
  };
}

export function getSignedUrl(publicId: string): string {
  assertCloudinaryConfigured();
  return cloudinary.url(publicId, {
    sign_url: true,
    secure: true,
  });
}

export async function deleteFromCloudinary(publicId: string): Promise<void> {
  assertCloudinaryConfigured();
  await cloudinary.uploader.destroy(publicId);
}

export default cloudinary;
