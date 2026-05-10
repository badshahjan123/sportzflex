// ============================================
// SportzFlex - Match Store (Zustand)
// ============================================

import { create } from 'zustand';
import type { Match, SportType, FanBattleMeter, ReactionCount } from '../types';

interface MatchState {
  // Current active match
  activeMatchId: string | null;
  activeMatch: Match | null;
  activeSport: SportType;

  // Live data
  liveViewerCount: number;
  fanBattleMeter: FanBattleMeter | null;
  reactionCounts: ReactionCount[];

  // Stream
  currentServerId: string | null;
  isPlaying: boolean;
  isFullscreen: boolean;
  isChatOverlayVisible: boolean;

  // Actions
  setActiveMatch: (match: Match) => void;
  setActiveSport: (sport: SportType) => void;
  setLiveViewerCount: (count: number) => void;
  setFanBattleMeter: (meter: FanBattleMeter) => void;
  setReactionCounts: (counts: ReactionCount[]) => void;
  setCurrentServer: (serverId: string) => void;
  setIsPlaying: (playing: boolean) => void;
  setIsFullscreen: (fullscreen: boolean) => void;
  toggleChatOverlay: () => void;
  resetMatch: () => void;
}

export const useMatchStore = create<MatchState>((set) => ({
  activeMatchId: null,
  activeMatch: null,
  activeSport: 'cricket',
  liveViewerCount: 0,
  fanBattleMeter: null,
  reactionCounts: [],
  currentServerId: null,
  isPlaying: false,
  isFullscreen: false,
  isChatOverlayVisible: true,

  setActiveMatch: (match: Match) =>
    set({
      activeMatch: match,
      activeMatchId: match._id,
      currentServerId: match.streamServers?.[0]?._id || null,
    }),

  setActiveSport: (sport: SportType) => set({ activeSport: sport }),

  setLiveViewerCount: (count: number) => set({ liveViewerCount: count }),

  setFanBattleMeter: (meter: FanBattleMeter) => set({ fanBattleMeter: meter }),

  setReactionCounts: (counts: ReactionCount[]) => set({ reactionCounts: counts }),

  setCurrentServer: (serverId: string) => set({ currentServerId: serverId }),

  setIsPlaying: (playing: boolean) => set({ isPlaying: playing }),

  setIsFullscreen: (fullscreen: boolean) => set({ isFullscreen: fullscreen }),

  toggleChatOverlay: () => set((state) => ({ isChatOverlayVisible: !state.isChatOverlayVisible })),

  resetMatch: () =>
    set({
      activeMatchId: null,
      activeMatch: null,
      liveViewerCount: 0,
      fanBattleMeter: null,
      reactionCounts: [],
      currentServerId: null,
      isPlaying: false,
      isFullscreen: false,
      isChatOverlayVisible: true,
    }),
}));
