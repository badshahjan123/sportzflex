// ============================================
// SportzFlex - Axios API Client
// Configured with interceptors, auth headers,
// token refresh, and retry logic
// ============================================

import axios, {
  AxiosInstance,
  AxiosError,
  InternalAxiosRequestConfig,
  AxiosResponse,
} from 'axios';
import { env } from '../config';
import { API_CONSTANTS, STORAGE_KEYS } from '../constants';
import { storageService } from '../services/storage';
import type { AuthTokens } from '../types';

let isRefreshing = false;
let failedQueue: Array<{
  resolve: (token: string) => void;
  reject: (error: AxiosError) => void;
}> = [];

const processQueue = (error: AxiosError | null, token: string | null) => {
  failedQueue.forEach((prom) => {
    if (error) {
      prom.reject(error);
    } else {
      prom.resolve(token!);
    }
  });
  failedQueue = [];
};

/**
 * Create and configure the main Axios instance
 */
const createApiClient = (): AxiosInstance => {
  const client = axios.create({
    baseURL: env.API_BASE_URL,
    timeout: API_CONSTANTS.TIMEOUT,
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
  });

  // ---- Request Interceptor ----
  client.interceptors.request.use(
    async (config: InternalAxiosRequestConfig) => {
      const tokens = await storageService.get<AuthTokens>(STORAGE_KEYS.AUTH_TOKENS);
      if (tokens?.accessToken) {
        config.headers.Authorization = `Bearer ${tokens.accessToken}`;
      }
      return config;
    },
    (error: AxiosError) => Promise.reject(error),
  );

  // ---- Response Interceptor ----
  client.interceptors.response.use(
    (response: AxiosResponse) => response,
    async (error: AxiosError) => {
      const originalRequest = error.config as InternalAxiosRequestConfig & {
        _retry?: boolean;
      };

      // Handle 401 - Token expired
      if (error.response?.status === 401 && !originalRequest._retry) {
        if (isRefreshing) {
          return new Promise((resolve, reject) => {
            failedQueue.push({
              resolve: (token: string) => {
                originalRequest.headers.Authorization = `Bearer ${token}`;
                resolve(client(originalRequest));
              },
              reject,
            });
          });
        }

        originalRequest._retry = true;
        isRefreshing = true;

        try {
          const tokens = await storageService.get<AuthTokens>(
            STORAGE_KEYS.AUTH_TOKENS,
          );

          if (!tokens?.refreshToken) {
            throw new Error('No refresh token available');
          }

          const { data } = await axios.post(
            `${env.API_BASE_URL}/auth/refresh`,
            { refreshToken: tokens.refreshToken },
          );

          const newTokens: AuthTokens = {
            accessToken: data.data.accessToken,
            refreshToken: data.data.refreshToken,
          };

          await storageService.set(STORAGE_KEYS.AUTH_TOKENS, newTokens);

          processQueue(null, newTokens.accessToken);

          originalRequest.headers.Authorization = `Bearer ${newTokens.accessToken}`;
          return client(originalRequest);
        } catch (refreshError) {
          processQueue(refreshError as AxiosError, null);
          await storageService.remove(STORAGE_KEYS.AUTH_TOKENS);
          await storageService.remove(STORAGE_KEYS.USER_DATA);
          // The auth store will handle navigation to login
          return Promise.reject(refreshError);
        } finally {
          isRefreshing = false;
        }
      }

      return Promise.reject(error);
    },
  );

  return client;
};

export const apiClient = createApiClient();

/**
 * Generic API request helper
 */
export const api = {
  get: <T>(url: string, params?: Record<string, unknown>) =>
    apiClient.get<T>(url, { params }).then((res) => res.data),

  post: <T>(url: string, data?: unknown) =>
    apiClient.post<T>(url, data).then((res) => res.data),

  put: <T>(url: string, data?: unknown) =>
    apiClient.put<T>(url, data).then((res) => res.data),

  patch: <T>(url: string, data?: unknown) =>
    apiClient.patch<T>(url, data).then((res) => res.data),

  delete: <T>(url: string) =>
    apiClient.delete<T>(url).then((res) => res.data),
};
