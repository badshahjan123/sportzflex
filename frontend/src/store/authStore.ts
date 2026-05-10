// ============================================
// SportzFlex - Auth Store (Zustand)
// ============================================

import { create } from 'zustand';
import { storageService } from '../services/storage';
import { socketService } from '../services/socket';
import { authApi } from '../api/auth';
import { STORAGE_KEYS } from '../constants';
import type { User, AuthTokens } from '../types';

interface AuthState {
  user: User | null;
  tokens: AuthTokens | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  isInitialized: boolean;
  error: string | null;

  // Actions
  initialize: () => Promise<void>;
  loginWithGoogle: (idToken: string, deviceId: string) => Promise<void>;
  loginAsGuest: (deviceId: string, displayName?: string) => Promise<void>;
  logout: () => Promise<void>;
  updateProfile: (data: Partial<Pick<User, 'displayName' | 'avatar' | 'favoriteTeams' | 'city'>>) => Promise<void>;
  setUser: (user: User) => void;
  clearError: () => void;
}

export const useAuthStore = create<AuthState>((set, get) => ({
  user: null,
  tokens: null,
  isAuthenticated: false,
  isLoading: false,
  isInitialized: false,
  error: null,

  initialize: async () => {
    try {
      set({ isLoading: true });
      const tokens = await storageService.get<AuthTokens>(STORAGE_KEYS.AUTH_TOKENS);
      const user = await storageService.get<User>(STORAGE_KEYS.USER_DATA);

      if (tokens && user) {
        set({
          tokens,
          user,
          isAuthenticated: true,
        });
        // Connect socket with auth
        await socketService.connect();
      }
    } catch (error) {
      console.error('[AuthStore] Initialize error:', error);
    } finally {
      set({ isLoading: false, isInitialized: true });
    }
  },

  loginWithGoogle: async (idToken: string, deviceId: string) => {
    try {
      set({ isLoading: true, error: null });
      const response = await authApi.googleLogin(idToken, deviceId);
      const { user, tokens } = response.data;

      await storageService.set(STORAGE_KEYS.AUTH_TOKENS, tokens);
      await storageService.set(STORAGE_KEYS.USER_DATA, user);

      set({
        user,
        tokens,
        isAuthenticated: true,
        isLoading: false,
      });

      await socketService.connect();
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : 'Google login failed';
      set({ error: message, isLoading: false });
      throw error;
    }
  },

  loginAsGuest: async (deviceId: string, displayName?: string) => {
    try {
      set({ isLoading: true, error: null });
      const response = await authApi.guestLogin(deviceId, displayName);
      const { user, tokens } = response.data;

      await storageService.set(STORAGE_KEYS.AUTH_TOKENS, tokens);
      await storageService.set(STORAGE_KEYS.USER_DATA, user);

      set({
        user,
        tokens,
        isAuthenticated: true,
        isLoading: false,
      });

      await socketService.connect();
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : 'Guest login failed';
      set({ error: message, isLoading: false });
      throw error;
    }
  },

  logout: async () => {
    try {
      set({ isLoading: true });
      await authApi.logout().catch(() => {}); // Best effort
      socketService.disconnect();
      await storageService.remove(STORAGE_KEYS.AUTH_TOKENS);
      await storageService.remove(STORAGE_KEYS.USER_DATA);
      set({
        user: null,
        tokens: null,
        isAuthenticated: false,
        isLoading: false,
        error: null,
      });
    } catch (error) {
      set({ isLoading: false });
    }
  },

  updateProfile: async (data) => {
    try {
      set({ isLoading: true, error: null });
      const response = await authApi.updateProfile(data);
      const updatedUser = response.data;

      await storageService.set(STORAGE_KEYS.USER_DATA, updatedUser);
      set({ user: updatedUser, isLoading: false });
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : 'Profile update failed';
      set({ error: message, isLoading: false });
      throw error;
    }
  },

  setUser: (user: User) => set({ user }),

  clearError: () => set({ error: null }),
}));
