// ============================================
// SportzFlex - FanBattleMeter Component
// ============================================

import React, { useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
} from 'react-native-reanimated';

import { colors, typography, spacing, borderRadius } from '../theme';

interface FanBattleMeterProps {
  teamAName: string;
  teamBName: string;
  teamAPercent: number; // e.g., 52
}

export const FanBattleMeter: React.FC<FanBattleMeterProps> = ({
  teamAName,
  teamBName,
  teamAPercent,
}) => {
  // Shared value driving GPU animation
  const progress = useSharedValue(50);

  useEffect(() => {
    // Smooth spring motion when percentages update via socket
    progress.value = withSpring(teamAPercent, { damping: 15, stiffness: 90 });
  }, [teamAPercent]);

  const animatedStyleA = useAnimatedStyle(() => {
    return {
      flex: progress.value / 100,
    };
  });

  const animatedStyleB = useAnimatedStyle(() => {
    return {
      flex: (100 - progress.value) / 100,
    };
  });

  return (
    <View style={styles.container}>
      <View style={styles.header}>
         <Text style={styles.tagline}>⚡ FAN DOMINANCE BATTLE</Text>
      </View>

      <View style={styles.meterTrack}>
         <Animated.View style={[styles.sideA, animatedStyleA]}>
             <Text style={styles.percText} numberOfLines={1}>{Math.round(teamAPercent)}%</Text>
         </Animated.View>
         <Animated.View style={[styles.sideB, animatedStyleB]}>
             <Text style={[styles.percText, {textAlign: 'right'}]} numberOfLines={1}>
               {Math.round(100 - teamAPercent)}%
             </Text>
         </Animated.View>
      </View>

      <View style={styles.labels}>
          <Text style={styles.teamLabel}>{teamAName.toUpperCase()}</Text>
          <Text style={styles.teamLabel}>{teamBName.toUpperCase()}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    backgroundColor: colors.background.secondary,
    borderBottomWidth: 1,
    borderBottomColor: colors.border.secondary,
  },
  header: {
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  tagline: {
    ...typography.badge,
    color: colors.neon.yellow,
    letterSpacing: 1.5,
  },
  meterTrack: {
    height: 24,
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: borderRadius.full,
    overflow: 'hidden',
    flexDirection: 'row',
  },
  sideA: {
    height: '100%',
    backgroundColor: colors.neon.blue,
    justifyContent: 'center',
    paddingHorizontal: 8,
  },
  sideB: {
    height: '100%',
    backgroundColor: colors.neon.green,
    justifyContent: 'center',
    paddingHorizontal: 8,
  },
  percText: {
    color: colors.background.primary,
    ...typography.labelSmall,
    fontWeight: '900',
    fontSize: 10,
  },
  labels: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 6,
  },
  teamLabel: {
    ...typography.labelSmall,
    color: colors.text.tertiary,
    fontSize: 10,
    fontWeight: '800',
  }
});
