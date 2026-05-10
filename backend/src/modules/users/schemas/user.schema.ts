// ============================================
// SportzFlex Backend - User Schema
// ============================================

import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';
import { ApiProperty } from '@nestjs/swagger';

export type UserDocument = User & Document;

@Schema({ timestamps: true, collection: 'users' })
export class User {
  @ApiProperty({ description: 'Display name of the user' })
  @Prop({ required: true, trim: true })
  displayName: string;

  @ApiProperty({ description: 'Email address (optional for guests)' })
  @Prop({ sparse: true, trim: true, lowercase: true })
  email?: string;

  @ApiProperty({ description: 'Avatar URL' })
  @Prop()
  avatar?: string;

  @ApiProperty({ description: 'Auth provider', enum: ['google', 'guest'] })
  @Prop({ required: true, enum: ['google', 'guest'] })
  provider: 'google' | 'guest';

  @ApiProperty({ description: 'Google ID for OAuth users' })
  @Prop({ sparse: true })
  googleId?: string;

  @ApiProperty({ description: 'Device ID for session management' })
  @Prop({ required: true })
  deviceId: string;

  @ApiProperty({ description: 'Hashed refresh token' })
  @Prop()
  refreshToken?: string;

  @ApiProperty({ description: 'List of favorite team IDs' })
  @Prop({ type: [String], default: [] })
  favoriteTeams: string[];

  @ApiProperty({ description: 'User city' })
  @Prop()
  city?: string;

  @ApiProperty({ description: 'User country' })
  @Prop()
  country?: string;

  @ApiProperty({ description: 'Fan score / engagement points' })
  @Prop({ default: 0 })
  fanScore: number;

  @ApiProperty({ description: 'Whether the user is verified' })
  @Prop({ default: false })
  isVerified: boolean;

  @ApiProperty({ description: 'Whether the user is banned' })
  @Prop({ default: false })
  isBanned: boolean;

  @ApiProperty({ description: 'Ban reason if applicable' })
  @Prop()
  banReason?: string;

  @ApiProperty({ description: 'Timestamp when the ban expires' })
  @Prop()
  banExpiresAt?: Date;
}

export const UserSchema = SchemaFactory.createForClass(User);

// Indexes
UserSchema.index({ email: 1 }, { unique: true, sparse: true });
UserSchema.index({ googleId: 1 }, { unique: true, sparse: true });
UserSchema.index({ deviceId: 1 });
UserSchema.index({ city: 1 });
UserSchema.index({ fanScore: -1 });
