// ============================================
// SportzFlex - Room API Endpoints
// ============================================

import { api } from './client';
import type { ApiResponse, PaginatedResponse, Room, RoomParticipant } from '../types';

export interface CreateRoomParams {
  name: string;
  matchId: string;
  maxParticipants?: number;
  isPrivate?: boolean;
}

export const roomApi = {
  /**
   * Get rooms for a match
   */
  getRooms: (matchId: string, page?: number, limit?: number) =>
    api.get<ApiResponse<PaginatedResponse<Room>>>('/rooms', {
      matchId,
      page,
      limit,
    } as Record<string, unknown>),

  /**
   * Create a new room
   */
  createRoom: (params: CreateRoomParams) =>
    api.post<ApiResponse<Room>>('/rooms', params),

  /**
   * Get room details
   */
  getRoomById: (roomId: string) =>
    api.get<ApiResponse<Room>>(`/rooms/${roomId}`),

  /**
   * Join room by invite code
   */
  joinByInviteCode: (inviteCode: string) =>
    api.post<ApiResponse<Room>>(`/rooms/join/${inviteCode}`),

  /**
   * Leave a room
   */
  leaveRoom: (roomId: string) =>
    api.post<ApiResponse<null>>(`/rooms/${roomId}/leave`),

  /**
   * Get room participants
   */
  getParticipants: (roomId: string) =>
    api.get<ApiResponse<RoomParticipant[]>>(`/rooms/${roomId}/participants`),
};
