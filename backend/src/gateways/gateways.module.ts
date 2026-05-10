// ============================================
// SportzFlex Backend - Gateways Module
// ============================================
import { Module } from '@nestjs/common';
import { AppGateway } from './app.gateway';
import { AuthModule } from '../modules/auth/auth.module';

@Module({
  imports: [AuthModule],
  providers: [AppGateway],
})
export class GatewaysModule {}
