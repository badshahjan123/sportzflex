/**
 * Shared Types Domain Layer
 * Acts as source of truth for both Backend DTOs and Frontend Interface models.
 */

export enum SportType {
  CRICKET = 'cricket',
  FOOTBALL = 'football',
}

export enum MatchStatus {
  UPCOMING = 'upcoming',
  LIVE = 'live',
  COMPLETED = 'completed',
  CANCELLED = 'cancelled',
}

export interface User {
  _id: string;
  displayName: string;
  email?: string;
  provider: 'guest' | 'google';
  deviceId: string;
  fanScore: number;
}

export interface Team {
  name: string;
  shortName: string;
  logo: string;
  primaryColor: string;
}

export interface Match {
  _id: string;
  sport: SportType;
  title: string;
  tournament: string;
  status: MatchStatus;
  teamA: Team;
  teamB: Team;
  startTime: string;
  liveViewers: number;
}
