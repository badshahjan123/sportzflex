// ============================================
// SportzFlex - Color System
// Dark mode primary with neon accents
// ============================================

export const colors = {
  // ---- Core Backgrounds ----
  background: {
    primary: '#0A0A0F',
    secondary: '#12121A',
    tertiary: '#1A1A25',
    card: '#16161F',
    elevated: '#1E1E2A',
    overlay: 'rgba(0, 0, 0, 0.7)',
    glass: 'rgba(22, 22, 31, 0.85)',
  },

  // ---- Neon Accent Colors ----
  neon: {
    blue: '#00D4FF',
    green: '#00FF88',
    purple: '#9B5CFF',
    pink: '#FF3CAC',
    orange: '#FF8C32',
    yellow: '#FFD700',
    red: '#FF4757',
    cyan: '#00E5FF',
  },

  // ---- Brand Gradient Stops ----
  gradient: {
    primary: ['#00D4FF', '#0088FF'] as const,
    secondary: ['#00FF88', '#00CC6A'] as const,
    accent: ['#9B5CFF', '#6B3AE8'] as const,
    fire: ['#FF4757', '#FF8C32'] as const,
    sunset: ['#FF3CAC', '#FF8C32'] as const,
    electric: ['#00D4FF', '#9B5CFF'] as const,
    dark: ['#1A1A25', '#0A0A0F'] as const,
    cardGlow: ['rgba(0, 212, 255, 0.1)', 'rgba(0, 212, 255, 0)'] as const,
  },

  // ---- Text Colors ----
  text: {
    primary: '#FFFFFF',
    secondary: '#A0A0B8',
    tertiary: '#6B6B80',
    muted: '#45455A',
    accent: '#00D4FF',
    success: '#00FF88',
    error: '#FF4757',
    warning: '#FFD700',
  },

  // ---- Border Colors ----
  border: {
    primary: 'rgba(255, 255, 255, 0.08)',
    secondary: 'rgba(255, 255, 255, 0.04)',
    accent: 'rgba(0, 212, 255, 0.3)',
    active: 'rgba(0, 212, 255, 0.6)',
    error: 'rgba(255, 71, 87, 0.5)',
  },

  // ---- Status Colors ----
  status: {
    live: '#FF4757',
    liveGlow: 'rgba(255, 71, 87, 0.3)',
    online: '#00FF88',
    offline: '#6B6B80',
    upcoming: '#FFD700',
  },

  // ---- Sport-Specific Colors ----
  sport: {
    cricket: '#00D4FF',
    football: '#00FF88',
  },

  // ---- Interactive States ----
  interactive: {
    pressed: 'rgba(255, 255, 255, 0.05)',
    hover: 'rgba(255, 255, 255, 0.08)',
    disabled: 'rgba(255, 255, 255, 0.02)',
    ripple: 'rgba(0, 212, 255, 0.15)',
  },

  // ---- Shadow Colors ----
  shadow: {
    primary: 'rgba(0, 0, 0, 0.5)',
    neonBlue: 'rgba(0, 212, 255, 0.3)',
    neonGreen: 'rgba(0, 255, 136, 0.3)',
    neonPurple: 'rgba(155, 92, 255, 0.3)',
  },

  // ---- Semantic Colors ----
  semantic: {
    success: '#00FF88',
    error: '#FF4757',
    warning: '#FFD700',
    info: '#00D4FF',
  },
} as const;

export type ColorTheme = typeof colors;
