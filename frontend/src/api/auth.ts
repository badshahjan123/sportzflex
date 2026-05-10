// ============================================
// SportzFlex - Auth API Endpoints
// ============================================

import { api } from './client';
import type { ApiResponse, AuthResponse, User } from '../types';

export const authApi = {
  /**
   * Login with Google OAuth token
   */
  googleLogin: (idToken: string, deviceId: string) =>
    api.post<ApiResponse<AuthResponse>>('/auth/google', { idToken, deviceId }),

  /**
   * Login as guest
   */
  guestLogin: (deviceId: string, displayName?: string) =>
    api.post<ApiResponse<AuthResponse>>('/auth/guest', { deviceId, displayName }),

  /**
   * Refresh authentication tokens
   */
  refreshTokens: (refreshToken: string) =>
    api.post<ApiResponse<{ accessToken: string; refreshToken: string }>>('/auth/refresh', {
      refreshToken,
    }),

  /**
   * Logout current session
   */
  logout: () => api.post<ApiResponse<null>>('/auth/logout'),

  /**
   * Get current user profile
   */
  getProfile: () => api.get<ApiResponse<User>>('/auth/profile'),

  /**
   * Update user profile
   */
  updateProfile: (data: Partial<Pick<User, 'displayName' | 'avatar' | 'favoriteTeams' | 'city'>>) =>
    api.patch<ApiResponse<User>>('/auth/profile', data),
};
