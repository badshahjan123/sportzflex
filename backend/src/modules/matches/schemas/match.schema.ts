// ============================================
// SportzFlex Backend - Match Schema
// ============================================

import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Schema as MongooseSchema } from 'mongoose';
import { ApiProperty } from '@nestjs/swagger';

export type MatchDocument = Match & Document;

@Schema({ timestamps: true, collection: 'matches' })
export class Match {
  @ApiProperty({ enum: ['cricket', 'football'] })
  @Prop({ required: true, enum: ['cricket', 'football'] })
  sport: 'cricket' | 'football';

  @ApiProperty()
  @Prop({ required: true })
  title: string;

  @ApiProperty()
  @Prop({ type: MongooseSchema.Types.Mixed, required: true })
  teamA: {
    name: string;
    shortName: string;
    logo: string;
    primaryColor: string;
    secondaryColor: string;
  };

  @ApiProperty()
  @Prop({ type: MongooseSchema.Types.Mixed, required: true })
  teamB: {
    name: string;
    shortName: string;
    logo: string;
    primaryColor: string;
    secondaryColor: string;
  };

  @ApiProperty({ enum: ['upcoming', 'live', 'completed', 'cancelled'] })
  @Prop({ required: true, enum: ['upcoming', 'live', 'completed', 'cancelled'], default: 'upcoming' })
  status: 'upcoming' | 'live' | 'completed' | 'cancelled';

  @ApiProperty()
  @Prop({ required: true })
  startTime: Date;

  @ApiProperty()
  @Prop({ required: true })
  venue: string;

  @ApiProperty()
  @Prop({ required: true })
  tournament: string;

  @ApiProperty()
  @Prop()
  scoreA?: string;

  @ApiProperty()
  @Prop()
  scoreB?: string;

  @ApiProperty()
  @Prop({ default: 0 })
  liveViewers: number;

  @ApiProperty()
  @Prop({ default: 0 })
  totalReactions: number;

  @ApiProperty()
  @Prop({ type: [MongooseSchema.Types.Mixed], default: [] })
  streamServers: Array<{
    name: string;
    url: string;
    quality: '480p' | '720p' | '1080p' | '4K';
    isActive: boolean;
    region: string;
  }>;
}

export const MatchSchema = SchemaFactory.createForClass(Match);

MatchSchema.index({ sport: 1, status: 1 });
MatchSchema.index({ status: 1, startTime: 1 });
MatchSchema.index({ startTime: 1 });
