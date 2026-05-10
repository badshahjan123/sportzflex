// ============================================
// SportzFlex Backend - Native Upstash REST Service
// ============================================

import { Injectable, OnModuleDestroy } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { WinstonLoggerService } from '../logger/winston.logger';

@Injectable()
export class RedisService implements OnModuleDestroy {
  private readonly url: string;
  private readonly token: string;

  constructor(
    private readonly configService: ConfigService,
    private readonly logger: WinstonLoggerService,
  ) {
    this.url = this.configService.get<string>('UPSTASH_REDIS_REST_URL') || '';
    this.token = this.configService.get<string>('UPSTASH_REDIS_REST_TOKEN') || '';

    if (!this.url || !this.token) {
      this.logger.error('Upstash REST credentials missing from .env', undefined, 'RedisService');
    } else {
      this.logger.log('Upstash HTTP Redis client initialized', 'RedisService');
    }
  }

  /**
   * Execute an atomic raw redis command via HTTP pipeline fetch
   */
  private async run(command: string[]): Promise<any> {
    try {
      const response = await fetch(this.url, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${this.token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(command),
      });

      if (!response.ok) {
        throw new Error(`Upstash HTTP Error: ${response.status} ${response.statusText}`);
      }

      const result = await response.json();
      return result.result;
    } catch (error) {
      this.logger.error(`Redis Cmd Failure: [${command[0]}]`, (error as Error).stack, 'RedisService');
      return null;
    }
  }

  async get(key: string): Promise<string | null> {
    return this.run(['GET', key]);
  }

  async set(key: string, value: string, ttlSeconds?: number): Promise<void> {
    if (ttlSeconds) {
      await this.run(['SET', key, value, 'EX', ttlSeconds.toString()]);
    } else {
      await this.run(['SET', key, value]);
    }
  }

  async del(key: string): Promise<void> {
    await this.run(['DEL', key]);
  }

  async incr(key: string): Promise<number> {
    const res = await this.run(['INCR', key]);
    return typeof res === 'number' ? res : 0;
  }

  async incrby(key: string, value: number): Promise<number> {
    const res = await this.run(['INCRBY', key, value.toString()]);
    return typeof res === 'number' ? res : 0;
  }

  async expire(key: string, seconds: number): Promise<void> {
    await this.run(['EXPIRE', key, seconds.toString()]);
  }

  async sadd(key: string, ...members: string[]): Promise<number> {
    return this.run(['SADD', key, ...members]);
  }

  async srem(key: string, ...members: string[]): Promise<number> {
    return this.run(['SREM', key, ...members]);
  }

  async smembers(key: string): Promise<string[]> {
    return this.run(['SMEMBERS', key]);
  }

  async exists(key: string): Promise<boolean> {
    const result = await this.run(['EXISTS', key]);
    return result === 1;
  }

  async publish(channel: string, message: string): Promise<number> {
    // Native publish over REST support for Upstash
    return this.run(['PUBLISH', channel, message]);
  }

  // Structural placeholder for legacy driver compatibility
  getClient(): any {
    return this; 
  }

  onModuleDestroy(): void {
    // No destruction needed for stateless fetch pipeline
  }
}
