// ============================================
// SportzFlex - Match API Endpoints
// ============================================

import { api } from './client';
import type { ApiResponse, PaginatedResponse, Match, SportType, MatchStatus } from '../types';

export interface GetMatchesParams {
  sport?: SportType;
  status?: MatchStatus;
  page?: number;
  limit?: number;
}

export const matchApi = {
  /**
   * Get matches with optional filters
   */
  getMatches: (params?: GetMatchesParams) =>
    api.get<ApiResponse<PaginatedResponse<Match>>>('/matches', params as Record<string, unknown>),

  /**
   * Get live matches
   */
  getLiveMatches: (sport?: SportType) =>
    api.get<ApiResponse<Match[]>>('/matches/live', sport ? { sport } : undefined),

  /**
   * Get upcoming matches
   */
  getUpcomingMatches: (sport?: SportType) =>
    api.get<ApiResponse<Match[]>>('/matches/upcoming', sport ? { sport } : undefined),

  /**
   * Get single match details
   */
  getMatchById: (matchId: string) =>
    api.get<ApiResponse<Match>>(`/matches/${matchId}`),

  /**
   * Get match streams
   */
  getMatchStreams: (matchId: string) =>
    api.get<ApiResponse<Match['streamServers']>>(`/matches/${matchId}/streams`),
};
