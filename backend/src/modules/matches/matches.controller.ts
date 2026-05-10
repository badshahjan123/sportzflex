// ============================================
// SportzFlex Backend - Matches Controller
// ============================================

import {
  Controller,
  Get,
  Post,
  Patch,
  Param,
  Query,
  Body,
  UseGuards,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth, ApiQuery } from '@nestjs/swagger';
import { MatchesService } from './matches.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { Public } from '../auth/decorators/public.decorator';

@ApiTags('Matches')
@Controller('matches')
export class MatchesController {
  constructor(private readonly matchesService: MatchesService) {}

  @Public()
  @Get()
  @ApiOperation({ summary: 'Get all matches with filters' })
  @ApiQuery({ name: 'sport', required: false, enum: ['cricket', 'football'] })
  @ApiQuery({ name: 'status', required: false, enum: ['upcoming', 'live', 'completed'] })
  @ApiQuery({ name: 'page', required: false, type: Number })
  @ApiQuery({ name: 'limit', required: false, type: Number })
  async getMatches(
    @Query('sport') sport?: string,
    @Query('status') status?: string,
    @Query('page') page?: number,
    @Query('limit') limit?: number,
  ) {
    const result = await this.matchesService.findAll(sport, status, page, limit);
    return { success: true, data: result };
  }

  @Public()
  @Get('live')
  @ApiOperation({ summary: 'Get live matches' })
  @ApiQuery({ name: 'sport', required: false })
  async getLiveMatches(@Query('sport') sport?: string) {
    const matches = await this.matchesService.findLive(sport);
    return { success: true, data: matches };
  }

  @Public()
  @Get('upcoming')
  @ApiOperation({ summary: 'Get upcoming matches' })
  @ApiQuery({ name: 'sport', required: false })
  async getUpcomingMatches(@Query('sport') sport?: string) {
    const matches = await this.matchesService.findUpcoming(sport);
    return { success: true, data: matches };
  }

  @Public()
  @Get(':id')
  @ApiOperation({ summary: 'Get match by ID' })
  async getMatchById(@Param('id') id: string) {
    const match = await this.matchesService.findById(id);
    return { success: true, data: match };
  }

  @Post()
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth('JWT-auth')
  @ApiOperation({ summary: 'Create a new match (admin)' })
  async createMatch(@Body() body: Partial<any>) {
    const match = await this.matchesService.create(body);
    return { success: true, data: match, message: 'Match created' };
  }

  @Patch(':id')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth('JWT-auth')
  @ApiOperation({ summary: 'Update a match (admin)' })
  async updateMatch(@Param('id') id: string, @Body() body: Partial<any>) {
    const match = await this.matchesService.update(id, body);
    return { success: true, data: match, message: 'Match updated' };
  }
}
