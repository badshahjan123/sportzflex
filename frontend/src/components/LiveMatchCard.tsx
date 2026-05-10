// ============================================
// SportzFlex - LiveMatchCard Component
// ============================================

import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

import { colors, typography, spacing, borderRadius } from '../theme';
import { formatViewerCount } from '../utils';
import type { Match, RootStackParamList } from '../types';

const { width } = Dimensions.get('window');
const CARD_WIDTH = width - spacing.lg * 2;

interface LiveMatchCardProps {
  match: Match;
}

export const LiveMatchCard: React.FC<LiveMatchCardProps> = ({ match }) => {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  const handlePress = () => {
    navigation.navigate('MatchScreen', { matchId: match._id });
  };

  return (
    <TouchableOpacity
      activeOpacity={0.9}
      onPress={handlePress}
      style={styles.container}
    >
      {/* External Card Border Neon Glow effect simulated via shadow and gradient */}
      <LinearGradient
        colors={['rgba(0, 212, 255, 0.4)', 'rgba(0,0,0,0)']}
        start={{x: 0, y: 0}}
        end={{x: 0, y: 1}}
        style={styles.glowWrapper}
      >
        <View style={styles.innerCard}>
          
          {/* Header Row */}
          <View style={styles.header}>
            <Text style={styles.tournament} numberOfLines={1}>
              {match.tournament.toUpperCase()}
            </Text>
            <View style={styles.liveBadge}>
              <View style={styles.liveDot} />
              <Text style={styles.liveText}>LIVE</Text>
            </View>
          </View>

          {/* Versus Matrix */}
          <View style={styles.matchBody}>
            <View style={styles.teamCol}>
              <Text style={styles.teamEmoji}>{match.teamA.logo}</Text>
              <Text style={styles.teamName}>{match.teamA.shortName}</Text>
              {match.scoreA && (
                 <Text style={styles.scoreTxt}>{match.scoreA}</Text>
              )}
            </View>

            <View style={styles.vsSeparator}>
               <View style={styles.vsLine} />
               <Text style={styles.vsText}>VS</Text>
               <View style={styles.vsLine} />
            </View>

            <View style={styles.teamCol}>
              <Text style={styles.teamEmoji}>{match.teamB.logo}</Text>
              <Text style={styles.teamName}>{match.teamB.shortName}</Text>
              {match.scoreB && (
                 <Text style={styles.scoreTxt}>{match.scoreB}</Text>
              )}
            </View>
          </View>

          {/* Stat Ribbon Bottom */}
          <View style={styles.footer}>
            <View style={styles.statItem}>
               <Text style={styles.statEmoji}>👁️‍🗨️</Text>
               <Text style={styles.statValue}>
                 {formatViewerCount(match.liveViewers)} WATCHING
               </Text>
            </View>
            <View style={styles.pipe} />
            <View style={styles.statItem}>
               <Text style={styles.statEmoji}>⚡</Text>
               <Text style={styles.statValue}>
                 {formatViewerCount(match.totalReactions || 0)} FLEXES
               </Text>
            </View>
          </View>

        </View>
      </LinearGradient>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    width: CARD_WIDTH,
    alignSelf: 'center',
    marginBottom: spacing.lg,
    shadowColor: colors.neon.blue,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.15,
    shadowRadius: 20,
    elevation: 8,
  },
  glowWrapper: {
    padding: 1.5, // creates the fake neon border
    borderRadius: borderRadius.xl,
  },
  innerCard: {
    backgroundColor: colors.background.card,
    borderRadius: borderRadius.xl - 1,
    padding: spacing.xl,
    minHeight: 180,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.xl,
  },
  tournament: {
    ...typography.caption,
    color: colors.text.tertiary,
    fontWeight: '800',
    letterSpacing: 1.5,
    flex: 1,
    marginRight: spacing.sm,
  },
  liveBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 71, 87, 0.12)',
    paddingHorizontal: spacing.md,
    paddingVertical: 4,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(255, 71, 87, 0.2)',
    gap: 6,
  },
  liveDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: colors.status.live,
  },
  liveText: {
    ...typography.badge,
    color: colors.status.live,
    fontSize: 10,
  },
  matchBody: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.xl,
  },
  teamCol: {
    flex: 1,
    alignItems: 'center',
  },
  teamEmoji: {
    fontSize: 32,
    marginBottom: spacing.xs,
  },
  teamName: {
    ...typography.h3,
    color: colors.text.primary,
    fontWeight: '900',
    marginBottom: spacing.2xs,
  },
  scoreTxt: {
    ...typography.bodySmall,
    color: colors.neon.blue,
    fontWeight: '700',
  },
  vsSeparator: {
    flex: 0.4,
    alignItems: 'center',
    justifyContent: 'center',
  },
  vsLine: {
    width: 1,
    height: 12,
    backgroundColor: colors.border.secondary,
  },
  vsText: {
    ...typography.labelSmall,
    color: colors.text.muted,
    marginVertical: 4,
    fontWeight: '900',
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderTopWidth: 1,
    borderTopColor: 'rgba(255,255,255,0.05)',
    paddingTop: spacing.md,
    gap: spacing.md,
  },
  statItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  statEmoji: {
    fontSize: 12,
  },
  statValue: {
    ...typography.captionSmall,
    color: colors.text.secondary,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  pipe: {
    width: 1,
    height: 10,
    backgroundColor: colors.border.secondary,
  }
});
