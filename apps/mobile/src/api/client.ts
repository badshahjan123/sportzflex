import axios from 'axios';
import { env } from '@/config/env';

export const apiClient = axios.create({
  baseURL: env.API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 15000,
});

// Placeholder for Auth interceptors to be applied during feature integration.
apiClient.interceptors.request.use((config) => {
  return config;
});
