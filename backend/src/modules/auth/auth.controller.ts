// ============================================
// SportzFlex Backend - Auth Controller
// ============================================

import {
  Controller,
  Post,
  Get,
  Patch,
  Body,
  UseGuards,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth, ApiResponse } from '@nestjs/swagger';
import { AuthService } from './auth.service';
import { UsersService } from '../users/users.service';
import { JwtAuthGuard } from './guards/jwt-auth.guard';
import { Public } from './decorators/public.decorator';
import { CurrentUser } from './decorators/current-user.decorator';
import {
  GoogleLoginDto,
  GuestLoginDto,
  RefreshTokenDto,
  UpdateProfileDto,
} from './dto/auth.dto';

@ApiTags('Auth')
@Controller('auth')
export class AuthController {
  constructor(
    private readonly authService: AuthService,
    private readonly usersService: UsersService,
  ) {}

  @Public()
  @Post('google')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Login with Google OAuth' })
  @ApiResponse({ status: 200, description: 'Login successful' })
  async googleLogin(@Body() dto: GoogleLoginDto) {
    const result = await this.authService.googleLogin(dto);
    return {
      success: true,
      data: result,
      message: 'Login successful',
    };
  }

  @Public()
  @Post('guest')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Login as guest' })
  @ApiResponse({ status: 200, description: 'Guest login successful' })
  async guestLogin(@Body() dto: GuestLoginDto) {
    const result = await this.authService.guestLogin(dto);
    return {
      success: true,
      data: result,
      message: 'Guest login successful',
    };
  }

  @Public()
  @Post('refresh')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Refresh authentication tokens' })
  async refreshTokens(@Body() dto: RefreshTokenDto) {
    // NOTE: In production, decode the refresh token to get userId
    // For now, this is a structural placeholder
    return {
      success: true,
      data: { message: 'Token refresh endpoint ready' },
    };
  }

  @Post('logout')
  @UseGuards(JwtAuthGuard)
  @HttpCode(HttpStatus.OK)
  @ApiBearerAuth('JWT-auth')
  @ApiOperation({ summary: 'Logout current session' })
  async logout(@CurrentUser('_id') userId: string) {
    await this.authService.logout(userId);
    return {
      success: true,
      data: null,
      message: 'Logged out successfully',
    };
  }

  @Get('profile')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth('JWT-auth')
  @ApiOperation({ summary: 'Get current user profile' })
  async getProfile(@CurrentUser('_id') userId: string) {
    const user = await this.usersService.findById(userId);
    return {
      success: true,
      data: user,
    };
  }

  @Patch('profile')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth('JWT-auth')
  @ApiOperation({ summary: 'Update user profile' })
  async updateProfile(
    @CurrentUser('_id') userId: string,
    @Body() dto: UpdateProfileDto,
  ) {
    const user = await this.usersService.update(userId, dto);
    return {
      success: true,
      data: user,
      message: 'Profile updated',
    };
  }
}
