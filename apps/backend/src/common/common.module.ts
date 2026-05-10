import { Global, Module } from '@nestjs/common';
import { RedisService } from './redis/redis.service';
import { WinstonLoggerService } from './logger/winston.logger';

@Global()
@Module({
  providers: [RedisService, WinstonLoggerService],
  exports: [RedisService, WinstonLoggerService],
})
export class CommonModule {}
