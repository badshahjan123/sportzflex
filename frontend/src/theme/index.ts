// ============================================
// SportzFlex - Theme System Export
// ============================================

export { colors } from './colors';
export { typography } from './typography';
export { spacing, borderRadius, layout } from './spacing';

export type { ColorTheme } from './colors';
export type { TypographyVariant } from './typography';
export type { SpacingKey, BorderRadiusKey } from './spacing';

export const theme = {
  colors: require('./colors').colors,
  typography: require('./typography').typography,
  spacing: require('./spacing').spacing,
  borderRadius: require('./spacing').borderRadius,
  layout: require('./spacing').layout,
} as const;
