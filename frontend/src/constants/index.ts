// ============================================
// SportzFlex - App Constants
// ============================================

export const APP_CONFIG = {
  name: 'SportzFlex',
  tagline: 'Watch. React. Flex.',
  version: '1.0.0',
  buildNumber: 1,
} as const;

export const API_CONSTANTS = {
  TIMEOUT: 15000,
  RETRY_COUNT: 3,
  RETRY_DELAY: 1000,
  STALE_TIME: 30000, // 30 seconds
  CACHE_TIME: 300000, // 5 minutes
  CHAT_PAGE_SIZE: 50,
  MATCHES_PAGE_SIZE: 20,
  NOTIFICATIONS_PAGE_SIZE: 30,
} as const;

export const SOCKET_EVENTS = {
  // Connection
  CONNECT: 'connect',
  DISCONNECT: 'disconnect',
  RECONNECT: 'reconnect',

  // Chat
  CHAT_JOIN: 'chat:join',
  CHAT_LEAVE: 'chat:leave',
  CHAT_MESSAGE: 'chat:message',
  CHAT_TYPING: 'chat:typing',
  CHAT_HISTORY: 'chat:history',

  // Reactions
  REACTION_SEND: 'reaction:send',
  REACTION_NEW: 'reaction:new',
  REACTION_COUNTS: 'reaction:counts',

  // Match
  MATCH_JOIN: 'match:join',
  MATCH_LEAVE: 'match:leave',
  MATCH_STATUS: 'match:status',
  MATCH_SCORE: 'match:score',
  MATCH_VIEWERS: 'match:viewers',

  // Room
  ROOM_JOIN: 'room:join',
  ROOM_LEAVE: 'room:leave',
  ROOM_JOINED: 'room:joined',
  ROOM_LEFT: 'room:left',
  ROOM_SYNC: 'room:sync',
  ROOM_MESSAGE: 'room:message',

  // Fan War
  FANWAR_TAP: 'fanwar:tap',
  FANWAR_UPDATE: 'fanwar:update',
  FANWAR_TERRITORY: 'fanwar:territory',
} as const;

export const STORAGE_KEYS = {
  AUTH_TOKENS: '@sportzflex/auth_tokens',
  USER_DATA: '@sportzflex/user_data',
  THEME_MODE: '@sportzflex/theme_mode',
  ONBOARDING_DONE: '@sportzflex/onboarding_done',
  FAVORITE_SPORT: '@sportzflex/favorite_sport',
  NOTIFICATION_PREFS: '@sportzflex/notification_prefs',
  LAST_MATCH_ID: '@sportzflex/last_match_id',
  DEVICE_ID: '@sportzflex/device_id',
} as const;

export const QUERY_KEYS = {
  MATCHES: 'matches',
  MATCH_DETAIL: 'match_detail',
  STREAMS: 'streams',
  CHAT_MESSAGES: 'chat_messages',
  ROOMS: 'rooms',
  ROOM_DETAIL: 'room_detail',
  NOTIFICATIONS: 'notifications',
  USER_PROFILE: 'user_profile',
  LEADERBOARD: 'leaderboard',
  TERRITORIES: 'territories',
  MEMES: 'memes',
} as const;

export const REACTION_EMOJIS: Record<string, string> = {
  fire: '🔥',
  heart: '❤️',
  laugh: '😂',
  cry: '😢',
  angry: '😡',
  clap: '👏',
  goal: '⚽',
  six: '🏏',
  wicket: '🎯',
} as const;

export const SPORTS = {
  CRICKET: 'cricket',
  FOOTBALL: 'football',
} as const;

export const MATCH_STATUS = {
  UPCOMING: 'upcoming',
  LIVE: 'live',
  COMPLETED: 'completed',
  CANCELLED: 'cancelled',
} as const;
