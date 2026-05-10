// ============================================
// SportzFlex Backend - Auth Service
// ============================================

import {
  Injectable,
  UnauthorizedException,
  ConflictException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import * as bcrypt from 'bcrypt';
import { UsersService } from '../users/users.service';
import { GoogleLoginDto, GuestLoginDto } from './dto/auth.dto';
import { JwtPayload } from './strategies/jwt.strategy';
import { WinstonLoggerService } from '../../common/logger/winston.logger';

@Injectable()
export class AuthService {
  constructor(
    private readonly usersService: UsersService,
    private readonly jwtService: JwtService,
    private readonly configService: ConfigService,
    private readonly logger: WinstonLoggerService,
  ) {}

  /**
   * Google OAuth login
   */
  async googleLogin(dto: GoogleLoginDto) {
    // In production, verify the idToken with Google's API
    // For now, decode it and extract user info
    // This will be fully implemented with Firebase Admin SDK
    try {
      // TODO: Verify with Firebase Admin SDK
      // const decodedToken = await admin.auth().verifyIdToken(dto.idToken);
      // For structure purposes, simulate a decoded token
      const decodedInfo = {
        uid: dto.idToken, // Will be replaced with actual Google UID
        email: `user_${Date.now()}@gmail.com`,
        name: 'Google User',
        picture: '',
      };

      let user = await this.usersService.findByGoogleId(decodedInfo.uid);

      if (!user) {
        user = await this.usersService.create({
          displayName: decodedInfo.name,
          email: decodedInfo.email,
          avatar: decodedInfo.picture,
          provider: 'google',
          googleId: decodedInfo.uid,
          deviceId: dto.deviceId,
        });
      }

      const tokens = await this.generateTokens({
        sub: user._id.toString(),
        email: user.email,
        provider: 'google',
      });

      await this.updateRefreshToken(user._id.toString(), tokens.refreshToken);

      this.logger.log(`Google login: ${user.displayName}`, 'AuthService');

      return {
        user: this.sanitizeUser(user),
        tokens,
      };
    } catch (error) {
      this.logger.error('Google login failed', (error as Error).stack, 'AuthService');
      throw new UnauthorizedException('Invalid Google token');
    }
  }

  /**
   * Guest login
   */
  async guestLogin(dto: GuestLoginDto) {
    let user = await this.usersService.findByDeviceId(dto.deviceId);

    if (!user) {
      const guestName = dto.displayName || `Fan_${Math.random().toString(36).substr(2, 6)}`;
      user = await this.usersService.create({
        displayName: guestName,
        provider: 'guest',
        deviceId: dto.deviceId,
      });
    }

    const tokens = await this.generateTokens({
      sub: user._id.toString(),
      provider: 'guest',
    });

    await this.updateRefreshToken(user._id.toString(), tokens.refreshToken);

    this.logger.log(`Guest login: ${user.displayName}`, 'AuthService');

    return {
      user: this.sanitizeUser(user),
      tokens,
    };
  }

  /**
   * Refresh tokens
   */
  async refreshTokens(userId: string, refreshToken: string) {
    const user = await this.usersService.findById(userId);

    if (!user || !user.refreshToken) {
      throw new UnauthorizedException('Access denied');
    }

    const isMatch = await bcrypt.compare(refreshToken, user.refreshToken);
    if (!isMatch) {
      throw new UnauthorizedException('Invalid refresh token');
    }

    const tokens = await this.generateTokens({
      sub: user._id.toString(),
      email: user.email,
      provider: user.provider,
    });

    await this.updateRefreshToken(user._id.toString(), tokens.refreshToken);

    return tokens;
  }

  /**
   * Logout
   */
  async logout(userId: string): Promise<void> {
    await this.usersService.updateRefreshToken(userId, null);
    this.logger.log(`User logged out: ${userId}`, 'AuthService');
  }

  /**
   * Generate JWT access + refresh tokens
   */
  private async generateTokens(payload: JwtPayload) {
    const [accessToken, refreshToken] = await Promise.all([
      this.jwtService.signAsync(payload, {
        secret: this.configService.get<string>('JWT_ACCESS_SECRET'),
        expiresIn: this.configService.get<string>('JWT_ACCESS_EXPIRY', '15m'),
      }),
      this.jwtService.signAsync(payload, {
        secret: this.configService.get<string>('JWT_REFRESH_SECRET'),
        expiresIn: this.configService.get<string>('JWT_REFRESH_EXPIRY', '7d'),
      }),
    ]);

    return { accessToken, refreshToken };
  }

  /**
   * Hash and store refresh token
   */
  private async updateRefreshToken(userId: string, refreshToken: string) {
    const hashedToken = await bcrypt.hash(refreshToken, 10);
    await this.usersService.updateRefreshToken(userId, hashedToken);
  }

  /**
   * Remove sensitive fields from user object
   */
  private sanitizeUser(user: any) {
    const obj = user.toObject ? user.toObject() : user;
    delete obj.refreshToken;
    delete obj.__v;
    return obj;
  }
}
