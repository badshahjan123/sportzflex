// ============================================
// SportzFlex - Core Type Definitions
// ============================================

// ---- Authentication Types ----
export interface User {
  _id: string;
  displayName: string;
  email?: string;
  avatar?: string;
  provider: 'google' | 'guest';
  deviceId: string;
  favoriteTeams: string[];
  city?: string;
  country?: string;
  fanScore: number;
  isVerified: boolean;
  isBanned: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
}

export interface AuthResponse {
  user: User;
  tokens: AuthTokens;
}

// ---- Match Types ----
export type SportType = 'cricket' | 'football';
export type MatchStatus = 'upcoming' | 'live' | 'completed' | 'cancelled';

export interface Team {
  _id: string;
  name: string;
  shortName: string;
  logo: string;
  primaryColor: string;
  secondaryColor: string;
}

export interface Match {
  _id: string;
  sport: SportType;
  title: string;
  teamA: Team;
  teamB: Team;
  status: MatchStatus;
  startTime: string;
  venue: string;
  tournament: string;
  scoreA?: string;
  scoreB?: string;
  liveViewers: number;
  totalReactions: number;
  streamServers: StreamServer[];
  createdAt: string;
  updatedAt: string;
}

// ---- Stream Types ----
export interface StreamServer {
  _id: string;
  name: string;
  url: string;
  quality: '480p' | '720p' | '1080p' | '4K';
  isActive: boolean;
  region: string;
}

export interface Stream {
  _id: string;
  matchId: string;
  servers: StreamServer[];
  isLive: boolean;
  startedAt?: string;
  endedAt?: string;
}

// ---- Chat Types ----
export interface ChatMessage {
  _id: string;
  matchId: string;
  userId: string;
  userName: string;
  userAvatar?: string;
  message: string;
  type: 'text' | 'emoji' | 'gif' | 'system';
  timestamp: string;
  isDeleted: boolean;
}

// ---- Reaction Types ----
export type ReactionType = 'fire' | 'heart' | 'laugh' | 'cry' | 'angry' | 'clap' | 'goal' | 'six' | 'wicket';

export interface Reaction {
  _id: string;
  matchId: string;
  userId: string;
  type: ReactionType;
  teamId: string;
  timestamp: string;
}

export interface ReactionCount {
  type: ReactionType;
  count: number;
}

// ---- Room Types ----
export type RoomStatus = 'active' | 'closed' | 'full';

export interface Room {
  _id: string;
  name: string;
  matchId: string;
  hostId: string;
  hostName: string;
  participantCount: number;
  maxParticipants: number;
  status: RoomStatus;
  inviteCode: string;
  isPrivate: boolean;
  createdAt: string;
}

export interface RoomParticipant {
  _id: string;
  roomId: string;
  userId: string;
  userName: string;
  userAvatar?: string;
  joinedAt: string;
  isHost: boolean;
}

// ---- Territory / Fan War Types ----
export interface Territory {
  _id: string;
  matchId: string;
  teamId: string;
  city: string;
  tapCount: number;
  dominancePercent: number;
}

export interface CityLeaderboard {
  city: string;
  totalTaps: number;
  topTeam: string;
  participants: number;
}

export interface FanBattleMeter {
  teamAPercent: number;
  teamBPercent: number;
  totalTaps: number;
}

// ---- Notification Types ----
export type NotificationType = 'match_start' | 'match_end' | 'room_invite' | 'fan_war' | 'system';

export interface Notification {
  _id: string;
  userId: string;
  type: NotificationType;
  title: string;
  body: string;
  data?: Record<string, string>;
  isRead: boolean;
  createdAt: string;
}

// ---- Meme Types ----
export interface Meme {
  _id: string;
  matchId: string;
  userId: string;
  imageUrl: string;
  caption: string;
  likes: number;
  shares: number;
  createdAt: string;
}

// ---- API Response Types ----
export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  hasMore: boolean;
}

// ---- Socket Event Types ----
export interface SocketEvents {
  // Chat events
  'chat:message': ChatMessage;
  'chat:typing': { userId: string; matchId: string };
  
  // Reaction events
  'reaction:new': Reaction;
  'reaction:counts': ReactionCount[];
  
  // Match events
  'match:status': { matchId: string; status: MatchStatus };
  'match:score': { matchId: string; scoreA: string; scoreB: string };
  'match:viewers': { matchId: string; count: number };
  
  // Room events
  'room:joined': RoomParticipant;
  'room:left': { roomId: string; userId: string };
  'room:sync': { roomId: string; timestamp: number };
  
  // Fan war events
  'fanwar:tap': { matchId: string; teamId: string; userId: string };
  'fanwar:update': FanBattleMeter;
  'fanwar:territory': Territory;
}

// ---- Navigation Types ----
export type RootStackParamList = {
  Splash: undefined;
  Auth: undefined;
  Main: undefined;
  MatchScreen: { matchId: string };
  RoomScreen: { roomId: string };
  CreateRoom: { matchId: string };
  Profile: undefined;
  Settings: undefined;
};

export type MainTabParamList = {
  Home: undefined;
  Explore: undefined;
  Rooms: undefined;
  FanZone: undefined;
  Profile: undefined;
};

export type HomeTabParamList = {
  Cricket: undefined;
  Football: undefined;
};
