import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class RedisService {
  private readonly url: string;
  private readonly token: string;

  constructor(private readonly config: ConfigService) {
    this.url = this.config.get<string>('UPSTASH_REDIS_REST_URL') || '';
    this.token = this.config.get<string>('UPSTASH_REDIS_REST_TOKEN') || '';
  }

  private async exec(cmd: string[]): Promise<any> {
    if (!this.url) return null;
    try {
      const res = await fetch(this.url, {
        method: 'POST',
        headers: { Authorization: `Bearer ${this.token}` },
        body: JSON.stringify(cmd),
      });
      const json = await res.json();
      return json.result;
    } catch (e) {
      return null;
    }
  }

  async get(key: string): Promise<string | null> {
    return this.exec(['GET', key]);
  }

  async set(key: string, val: string, ttl?: number): Promise<void> {
    if (ttl) {
      await this.exec(['SET', key, val, 'EX', ttl.toString()]);
    } else {
      await this.exec(['SET', key, val]);
    }
  }

  async incr(key: string): Promise<number> {
    const res = await this.exec(['INCR', key]);
    return res || 0;
  }
}
