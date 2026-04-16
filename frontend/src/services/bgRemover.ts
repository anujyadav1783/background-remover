import api from './api';
import type { UploadResponse, BgRemoveResponse } from '../types';

export async function uploadImage(file: File): Promise<UploadResponse> {
  const formData = new FormData();
  formData.append('image', file);

  const response = await api.post('/upload', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });

  return response.data;
}

export async function removeBackground(imageUrl: string): Promise<BgRemoveResponse> {
  const response = await api.post('/remove-background', { imageUrl });
  return response.data;
}
