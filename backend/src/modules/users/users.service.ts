// ============================================
// SportzFlex Backend - Users Service
// ============================================

import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { User, UserDocument } from './schemas/user.schema';
import { WinstonLoggerService } from '../../common/logger/winston.logger';

@Injectable()
export class UsersService {
  constructor(
    @InjectModel(User.name) private readonly userModel: Model<UserDocument>,
    private readonly logger: WinstonLoggerService,
  ) {}

  /**
   * Create a new user
   */
  async create(userData: Partial<User>): Promise<UserDocument> {
    const user = new this.userModel(userData);
    this.logger.log(`User created: ${user.displayName}`, 'UsersService');
    return user.save();
  }

  /**
   * Find user by ID
   */
  async findById(id: string): Promise<UserDocument | null> {
    return this.userModel.findById(id).exec();
  }

  /**
   * Find user by email
   */
  async findByEmail(email: string): Promise<UserDocument | null> {
    return this.userModel.findOne({ email }).exec();
  }

  /**
   * Find user by Google ID
   */
  async findByGoogleId(googleId: string): Promise<UserDocument | null> {
    return this.userModel.findOne({ googleId }).exec();
  }

  /**
   * Find user by device ID
   */
  async findByDeviceId(deviceId: string): Promise<UserDocument | null> {
    return this.userModel.findOne({ deviceId, provider: 'guest' }).exec();
  }

  /**
   * Update user
   */
  async update(id: string, updateData: Partial<User>): Promise<UserDocument | null> {
    return this.userModel
      .findByIdAndUpdate(id, { $set: updateData }, { new: true })
      .exec();
  }

  /**
   * Update refresh token
   */
  async updateRefreshToken(id: string, refreshToken: string | null): Promise<void> {
    await this.userModel.findByIdAndUpdate(id, { refreshToken }).exec();
  }

  /**
   * Increment fan score
   */
  async incrementFanScore(id: string, points: number): Promise<void> {
    await this.userModel.findByIdAndUpdate(id, { $inc: { fanScore: points } }).exec();
  }

  /**
   * Ban a user
   */
  async banUser(id: string, reason: string, expiresAt?: Date): Promise<void> {
    await this.userModel.findByIdAndUpdate(id, {
      isBanned: true,
      banReason: reason,
      banExpiresAt: expiresAt,
    }).exec();
    this.logger.warn(`User banned: ${id}, reason: ${reason}`, 'UsersService');
  }

  /**
   * Unban a user
   */
  async unbanUser(id: string): Promise<void> {
    await this.userModel.findByIdAndUpdate(id, {
      isBanned: false,
      banReason: null,
      banExpiresAt: null,
    }).exec();
  }

  /**
   * Get leaderboard by fan score
   */
  async getLeaderboard(limit = 50): Promise<UserDocument[]> {
    return this.userModel
      .find({ isBanned: false })
      .sort({ fanScore: -1 })
      .limit(limit)
      .select('displayName avatar fanScore city')
      .exec();
  }
}
