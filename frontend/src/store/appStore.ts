// ============================================
// SportzFlex - App Store (Zustand)
// Global app state management
// ============================================

import { create } from 'zustand';

interface AppState {
  // Connection status
  isOnline: boolean;
  isSocketConnected: boolean;

  // UI state
  isBottomSheetOpen: boolean;
  bottomSheetContent: string | null;

  // Notifications
  unreadNotificationCount: number;

  // Actions
  setOnline: (online: boolean) => void;
  setSocketConnected: (connected: boolean) => void;
  openBottomSheet: (content: string) => void;
  closeBottomSheet: () => void;
  setUnreadNotificationCount: (count: number) => void;
  incrementUnreadNotifications: () => void;
}

export const useAppStore = create<AppState>((set) => ({
  isOnline: true,
  isSocketConnected: false,
  isBottomSheetOpen: false,
  bottomSheetContent: null,
  unreadNotificationCount: 0,

  setOnline: (online: boolean) => set({ isOnline: online }),

  setSocketConnected: (connected: boolean) => set({ isSocketConnected: connected }),

  openBottomSheet: (content: string) =>
    set({ isBottomSheetOpen: true, bottomSheetContent: content }),

  closeBottomSheet: () =>
    set({ isBottomSheetOpen: false, bottomSheetContent: null }),

  setUnreadNotificationCount: (count: number) => set({ unreadNotificationCount: count }),

  incrementUnreadNotifications: () =>
    set((state) => ({ unreadNotificationCount: state.unreadNotificationCount + 1 })),
}));
