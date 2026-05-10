// ============================================
// SportzFlex - GradientButton Component
// ============================================

import React from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  ActivityIndicator,
  ViewStyle,
  TextStyle,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { colors, typography, borderRadius, spacing } from '../theme';

interface GradientButtonProps {
  title: string;
  onPress: () => void;
  loading?: boolean;
  disabled?: boolean;
  variant?: 'primary' | 'secondary' | 'fire' | 'electric';
  outline?: boolean;
  style?: ViewStyle;
  textStyle?: TextStyle;
  icon?: React.ReactNode;
}

export const GradientButton: React.FC<GradientButtonProps> = ({
  title,
  onPress,
  loading = false,
  disabled = false,
  variant = 'primary',
  outline = false,
  style,
  textStyle,
  icon,
}) => {
  const gradientColors = colors.gradient[variant] || colors.gradient.primary;
  
  const isActuallyDisabled = disabled || loading;

  if (outline) {
    return (
      <TouchableOpacity
        activeOpacity={0.7}
        onPress={onPress}
        disabled={isActuallyDisabled}
        style={[
          styles.outlineBtn,
          { borderColor: gradientColors[0] },
          style,
          isActuallyDisabled && styles.disabled,
        ]}
      >
        {loading ? (
          <ActivityIndicator size="small" color={gradientColors[0]} />
        ) : (
          <>
            {icon}
            <Text style={[styles.outlineText, { color: gradientColors[0] }, textStyle]}>
              {title}
            </Text>
          </>
        )}
      </TouchableOpacity>
    );
  }

  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={onPress}
      disabled={isActuallyDisabled}
      style={[styles.touchable, style, isActuallyDisabled && styles.disabled]}
    >
      <LinearGradient
        colors={gradientColors as any}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={styles.gradient}
      >
        {loading ? (
          <ActivityIndicator size="small" color="#FFFFFF" />
        ) : (
          <>
            {icon}
            <Text style={[styles.text, textStyle]}>{title}</Text>
          </>
        )}
      </LinearGradient>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  touchable: {
    height: 54,
    borderRadius: borderRadius.md,
    overflow: 'hidden',
  },
  gradient: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    gap: spacing.sm,
    paddingHorizontal: spacing.xl,
  },
  outlineBtn: {
    height: 54,
    borderRadius: borderRadius.md,
    borderWidth: 1.5,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    gap: spacing.sm,
    backgroundColor: 'transparent',
  },
  text: {
    ...typography.h4,
    color: colors.background.primary,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  outlineText: {
    ...typography.h4,
    fontWeight: '700',
  },
  disabled: {
    opacity: 0.6,
  },
});
