// ============================================
// SportzFlex Backend - Matches Service
// ============================================

import { Injectable, OnModuleInit } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Match, MatchDocument } from './schemas/match.schema';
import { WinstonLoggerService } from '../../common/logger/winston.logger';

@Injectable()
export class MatchesService implements OnModuleInit {
  constructor(
    @InjectModel(Match.name) private readonly matchModel: Model<MatchDocument>,
    private readonly logger: WinstonLoggerService,
  ) {}

  async onModuleInit() {
    // Seed database automatically for local development verification
    const count = await this.matchModel.countDocuments().exec();
    if (count === 0) {
      this.logger.log('Empty DB detected. Injecting premium seed matches...', 'MatchesService');
      
      await this.matchModel.create([
        {
          sport: 'cricket',
          title: 'World Cup Semi Finals',
          tournament: 'ICC Cricket World Cup 2026',
          status: 'live',
          venue: 'MCG, Australia',
          startTime: new Date(),
          teamA: { name: 'India', shortName: 'IND', logo: '🇮🇳', primaryColor: '#00D4FF', secondaryColor: '#FFFFFF' },
          teamB: { name: 'Pakistan', shortName: 'PAK', logo: '🇵🇰', primaryColor: '#00FF88', secondaryColor: '#FFFFFF' },
          scoreA: '284/4 (42.1)',
          scoreB: 'Not Batted',
          liveViewers: 84250,
          totalReactions: 1200400,
          streamServers: [{ name: 'Server Asia-1', url: 'http://test.com', quality: '1080p', isActive: true, region: 'IN' }]
        },
        {
          sport: 'football',
          title: 'Derby Day Live',
          tournament: 'Premier League',
          status: 'live',
          venue: 'Old Trafford',
          startTime: new Date(),
          teamA: { name: 'Manchester United', shortName: 'MUN', logo: '😈', primaryColor: '#FF4757', secondaryColor: '#FFFFFF' },
          teamB: { name: 'Liverpool', shortName: 'LIV', logo: '🔴', primaryColor: '#FF3CAC', secondaryColor: '#FFFFFF' },
          scoreA: '2',
          scoreB: '2',
          liveViewers: 105200,
          totalReactions: 800300,
          streamServers: []
        },
        {
          sport: 'cricket',
          title: 'Bilateral Series T20',
          tournament: 'IPL 2026',
          status: 'upcoming',
          venue: 'Wankhede Stadium',
          startTime: new Date(Date.now() + 3600 * 1000 * 5), // 5 hrs from now
          teamA: { name: 'Mumbai Indians', shortName: 'MI', logo: '🌊', primaryColor: '#00D4FF', secondaryColor: '#FFFFFF' },
          teamB: { name: 'CSK', shortName: 'CSK', logo: '🦁', primaryColor: '#FFD700', secondaryColor: '#FFFFFF' },
          liveViewers: 0,
          totalReactions: 0
        }
      ]);
      this.logger.log('Database Seeded successfully.', 'MatchesService');
    }
  }


  async findAll(
    sport?: string,
    status?: string,
    page = 1,
    limit = 20,
  ): Promise<{ data: MatchDocument[]; total: number; page: number; limit: number; hasMore: boolean }> {
    const filter: Record<string, unknown> = {};
    if (sport) filter.sport = sport;
    if (status) filter.status = status;

    const [data, total] = await Promise.all([
      this.matchModel
        .find(filter)
        .sort({ startTime: -1 })
        .skip((page - 1) * limit)
        .limit(limit)
        .exec(),
      this.matchModel.countDocuments(filter).exec(),
    ]);

    return { data, total, page, limit, hasMore: page * limit < total };
  }

  async findLive(sport?: string): Promise<MatchDocument[]> {
    const filter: Record<string, unknown> = { status: 'live' };
    if (sport) filter.sport = sport;
    return this.matchModel.find(filter).sort({ liveViewers: -1 }).exec();
  }

  async findUpcoming(sport?: string): Promise<MatchDocument[]> {
    const filter: Record<string, unknown> = { status: 'upcoming' };
    if (sport) filter.sport = sport;
    return this.matchModel.find(filter).sort({ startTime: 1 }).limit(20).exec();
  }

  async findById(id: string): Promise<MatchDocument | null> {
    return this.matchModel.findById(id).exec();
  }

  async create(matchData: Partial<Match>): Promise<MatchDocument> {
    const match = new this.matchModel(matchData);
    this.logger.log(`Match created: ${match.title}`, 'MatchesService');
    return match.save();
  }

  async update(id: string, updateData: Partial<Match>): Promise<MatchDocument | null> {
    return this.matchModel.findByIdAndUpdate(id, { $set: updateData }, { new: true }).exec();
  }

  async updateViewerCount(id: string, count: number): Promise<void> {
    await this.matchModel.findByIdAndUpdate(id, { liveViewers: count }).exec();
  }

  async incrementReactions(id: string, count = 1): Promise<void> {
    await this.matchModel.findByIdAndUpdate(id, { $inc: { totalReactions: count } }).exec();
  }
}
