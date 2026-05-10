// ============================================
// SportzFlex Backend - Auth DTOs
// ============================================

import { IsString, IsOptional, IsNotEmpty, MinLength } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class GoogleLoginDto {
  @ApiProperty({ description: 'Google OAuth ID token' })
  @IsString()
  @IsNotEmpty()
  idToken: string;

  @ApiProperty({ description: 'Device ID for session management' })
  @IsString()
  @IsNotEmpty()
  deviceId: string;
}

export class GuestLoginDto {
  @ApiProperty({ description: 'Device ID for session management' })
  @IsString()
  @IsNotEmpty()
  deviceId: string;

  @ApiPropertyOptional({ description: 'Display name for guest user' })
  @IsString()
  @IsOptional()
  @MinLength(2)
  displayName?: string;
}

export class RefreshTokenDto {
  @ApiProperty({ description: 'Refresh token' })
  @IsString()
  @IsNotEmpty()
  refreshToken: string;
}

export class UpdateProfileDto {
  @ApiPropertyOptional({ description: 'Display name' })
  @IsString()
  @IsOptional()
  @MinLength(2)
  displayName?: string;

  @ApiPropertyOptional({ description: 'Avatar URL' })
  @IsString()
  @IsOptional()
  avatar?: string;

  @ApiPropertyOptional({ description: 'List of favorite team IDs' })
  @IsOptional()
  favoriteTeams?: string[];

  @ApiPropertyOptional({ description: 'City' })
  @IsString()
  @IsOptional()
  city?: string;
}
