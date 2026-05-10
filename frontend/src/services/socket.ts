// ============================================
// SportzFlex - Socket.IO Service
// Real-time connection with auto-reconnect,
// event throttling, and typed event handling
// ============================================

import { io, Socket } from 'socket.io-client';
import { env, isDev } from '../config';
import { storageService } from './storage';
import { STORAGE_KEYS } from '../constants';
import type { AuthTokens } from '../types';

type SocketCallback = (...args: unknown[]) => void;

class SocketService {
  private socket: Socket | null = null;
  private eventThrottles: Map<string, number> = new Map();
  private readonly THROTTLE_MS = 100;

  /**
   * Initialize and connect socket
   */
  async connect(): Promise<void> {
    if (this.socket?.connected) return;

    const tokens = await storageService.get<AuthTokens>(STORAGE_KEYS.AUTH_TOKENS);

    this.socket = io(env.SOCKET_URL, {
      transports: ['websocket'],
      autoConnect: true,
      reconnection: true,
      reconnectionAttempts: 10,
      reconnectionDelay: 1000,
      reconnectionDelayMax: 5000,
      timeout: 10000,
      auth: {
        token: tokens?.accessToken || '',
      },
    });

    this.setupDefaultListeners();

    if (isDev) {
      console.log('[Socket] Connecting to:', env.SOCKET_URL);
    }
  }

  /**
   * Setup default connection listeners
   */
  private setupDefaultListeners(): void {
    if (!this.socket) return;

    this.socket.on('connect', () => {
      if (isDev) console.log('[Socket] Connected:', this.socket?.id);
    });

    this.socket.on('disconnect', (reason) => {
      if (isDev) console.log('[Socket] Disconnected:', reason);
    });

    this.socket.on('connect_error', (error) => {
      if (isDev) console.error('[Socket] Connection error:', error.message);
    });

    this.socket.on('reconnect', (attemptNumber) => {
      if (isDev) console.log('[Socket] Reconnected after', attemptNumber, 'attempts');
    });

    this.socket.on('reconnect_error', (error) => {
      if (isDev) console.error('[Socket] Reconnection error:', error.message);
    });
  }

  /**
   * Emit an event with optional throttling
   */
  emit(event: string, data?: unknown, throttle = true): void {
    if (!this.socket?.connected) {
      if (isDev) console.warn('[Socket] Not connected, cannot emit:', event);
      return;
    }

    if (throttle) {
      const lastEmit = this.eventThrottles.get(event) || 0;
      const now = Date.now();
      if (now - lastEmit < this.THROTTLE_MS) return;
      this.eventThrottles.set(event, now);
    }

    this.socket.emit(event, data);
  }

  /**
   * Listen for an event
   */
  on(event: string, callback: SocketCallback): void {
    if (!this.socket) {
      if (isDev) console.warn('[Socket] Not initialized, cannot listen:', event);
      return;
    }
    this.socket.on(event, callback);
  }

  /**
   * Remove a specific event listener
   */
  off(event: string, callback?: SocketCallback): void {
    if (!this.socket) return;
    if (callback) {
      this.socket.off(event, callback);
    } else {
      this.socket.off(event);
    }
  }

  /**
   * Listen for an event once
   */
  once(event: string, callback: SocketCallback): void {
    if (!this.socket) return;
    this.socket.once(event, callback);
  }

  /**
   * Join a match room
   */
  joinMatch(matchId: string): void {
    this.emit('match:join', { matchId }, false);
  }

  /**
   * Leave a match room
   */
  leaveMatch(matchId: string): void {
    this.emit('match:leave', { matchId }, false);
  }

  /**
   * Join a squad room
   */
  joinRoom(roomId: string): void {
    this.emit('room:join', { roomId }, false);
  }

  /**
   * Leave a squad room
   */
  leaveRoom(roomId: string): void {
    this.emit('room:leave', { roomId }, false);
  }

  /**
   * Send a chat message
   */
  sendChatMessage(matchId: string, text: string, user: string): void {
    this.emit('chat:send', { matchId, text, user }, false);
  }

  /**
   * Send a reaction
   */
  sendReaction(matchId: string, emoji: string, teamId?: string): void {
    this.emit('reaction:send', { matchId, emoji, teamId });
  }

  /**
   * Send a fan war tap
   */
  sendFanWarTap(matchId: string, teamId: string): void {
    this.emit('fanwar:tap', { matchId, teamId });
  }

  /**
   * Update auth token
   */
  async updateAuth(): Promise<void> {
    const tokens = await storageService.get<AuthTokens>(STORAGE_KEYS.AUTH_TOKENS);
    if (this.socket && tokens?.accessToken) {
      this.socket.auth = { token: tokens.accessToken };
      if (this.socket.connected) {
        this.socket.disconnect().connect();
      }
    }
  }

  /**
   * Check if connected
   */
  get isConnected(): boolean {
    return this.socket?.connected || false;
  }

  /**
   * Get socket ID
   */
  get socketId(): string | undefined {
    return this.socket?.id;
  }

  /**
   * Disconnect socket
   */
  disconnect(): void {
    if (this.socket) {
      this.socket.removeAllListeners();
      this.socket.disconnect();
      this.socket = null;
      this.eventThrottles.clear();
    }
  }
}

export const socketService = new SocketService();
