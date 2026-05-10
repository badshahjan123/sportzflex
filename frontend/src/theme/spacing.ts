// ============================================
// SportzFlex - Spacing & Layout System
// ============================================

export const spacing = {
  /** 2px */
  '2xs': 2,
  /** 4px */
  xs: 4,
  /** 8px */
  sm: 8,
  /** 12px */
  md: 12,
  /** 16px */
  lg: 16,
  /** 20px */
  xl: 20,
  /** 24px */
  '2xl': 24,
  /** 32px */
  '3xl': 32,
  /** 40px */
  '4xl': 40,
  /** 48px */
  '5xl': 48,
  /** 64px */
  '6xl': 64,
  /** 80px */
  '7xl': 80,
  /** 96px */
  '8xl': 96,
} as const;

export const borderRadius = {
  none: 0,
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  '2xl': 24,
  '3xl': 32,
  full: 9999,
} as const;

export const layout = {
  screenPadding: 16,
  cardPadding: 16,
  sectionGap: 24,
  headerHeight: 56,
  tabBarHeight: 64,
  bottomSafeArea: 34,
  matchCardHeight: 200,
  avatarSm: 32,
  avatarMd: 40,
  avatarLg: 56,
  avatarXl: 80,
  iconSm: 16,
  iconMd: 24,
  iconLg: 32,
  iconXl: 48,
  buttonHeight: 48,
  inputHeight: 52,
  chipHeight: 32,
} as const;

export type SpacingKey = keyof typeof spacing;
export type BorderRadiusKey = keyof typeof borderRadius;
