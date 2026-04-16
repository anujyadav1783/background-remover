import api from './api';
import type { DashboardData } from '../types';

export async function fetchDashboard(): Promise<DashboardData> {
  const response = await api.get('/user/dashboard');
  return response.data.data;
}
