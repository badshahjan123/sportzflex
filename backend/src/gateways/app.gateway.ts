// ============================================
// SportzFlex Backend - Production Socket Gateway
// ============================================

import {
  WebSocketGateway,
  WebSocketServer,
  SubscribeMessage,
  OnGatewayInit,
  OnGatewayConnection,
  OnGatewayDisconnect,
  MessageBody,
  ConnectedSocket,
} from '@nestjs/websockets';
import { Logger } from '@nestjs/common';
import { Server, Socket } from 'socket.io';
import { RedisService } from '../common/redis/redis.service';

@WebSocketGateway({
  cors: { origin: '*' },
  transports: ['websocket'],
})
export class AppGateway
  implements OnGatewayInit, OnGatewayConnection, OnGatewayDisconnect
{
  @WebSocketServer() server: Server;
  private logger: Logger = new Logger('AppGateway');

  constructor(private readonly redisService: RedisService) {}

  afterInit(server: Server) {
    this.logger.log('⚡ High-Frequency Socket Hub Initialized');
  }

  async handleConnection(client: Socket) {
    // In production, read handshake auth token here
    this.logger.log(`🔗 Socket Connected: [${client.id}]`);
  }

  handleDisconnect(client: Socket) {
    this.logger.log(`❌ Socket Disconnected: [${client.id}]`);
  }

  // ============================================
  // ROOM MANAGEMENT
  // ============================================
  
  @SubscribeMessage('match:join')
  async handleJoinMatch(
    @ConnectedSocket() client: Socket,
    @MessageBody() data: { matchId: string },
  ) {
    const roomName = `match:${data.matchId}`;
    await client.join(roomName);
    
    // Increment Viewer Count in Redis
    await this.redisService.incr(`match:${data.matchId}:viewers`);
    
    this.logger.log(`Client ${client.id} joined ${roomName}`);
    
    // Return current room state to user
    return { success: true, room: roomName };
  }

  @SubscribeMessage('match:leave')
  async handleLeaveMatch(
    @ConnectedSocket() client: Socket,
    @MessageBody() data: { matchId: string },
  ) {
    const roomName = `match:${data.matchId}`;
    await client.leave(roomName);
    
    // Decrement Viewer Count safely
    const count = await this.redisService.get(`match:${data.matchId}:viewers`);
    if (count && parseInt(count) > 0) {
      await this.redisService.getClient().decr(`match:${data.matchId}:viewers`);
    }
    
    this.logger.log(`Client ${client.id} left ${roomName}`);
  }

  // ============================================
  // LIVE CHAT PIPELINE
  // ============================================

  @SubscribeMessage('chat:send')
  async handleChatMessage(
    @ConnectedSocket() client: Socket,
    @MessageBody() data: { matchId: string; text: string; user: string; avatar?: string },
  ) {
    if (!data.matchId || !data.text) return;

    const payload = {
      id: `${Date.now()}-${Math.random().toString(36).substr(2, 5)}`,
      user: data.user || 'Anonymous Fan',
      text: data.text,
      avatar: data.avatar,
      timestamp: new Date().toISOString(),
    };

    // BROADCAST: Emit only to the users inside this match's channel
    this.server.to(`match:${data.matchId}`).emit('chat:message', payload);
  }

  // ============================================
  // REACTION & FLEX ENGINE
  // ============================================

  @SubscribeMessage('reaction:send')
  async handleReaction(
    @ConnectedSocket() client: Socket,
    @MessageBody() data: { matchId: string; emoji: string; teamId?: string },
  ) {
    if (!data.matchId || !data.emoji) return;

    // 1. ATOMIC LOGGING: Increment total counts in high-speed cache
    await this.redisService.incr(`match:${data.matchId}:reactions:${data.emoji}`);
    
    // 2. TUG OF WAR LOGIC: If linked to a team, update the battle counter
    if (data.teamId) {
       await this.redisService.incr(`match:${data.matchId}:battle:${data.teamId}`);
    }

    // 3. EPHEMERAL RELAY: Send signal to room so UI particles trigger globally
    // We optimize bandwidth by sending minimum payload
    this.server.to(`match:${data.matchId}`).emit('reaction:broadcast', {
      emoji: data.emoji
    });
  }
}
