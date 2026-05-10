// ============================================
// SportzFlex - Final Home Screen Dashboard
// ============================================

import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
  RefreshControl,
} from 'react-native';
import { useQuery } from '@tanstack/react-query';
import LinearGradient from 'react-native-linear-gradient';

import { colors, typography, spacing, layout, borderRadius } from '../theme';
import { ScreenContainer, LiveMatchCard } from '../components';
import { matchApi } from '../api';
import { QUERY_KEYS } from '../constants';
import type { SportType } from '../types';

export const HomeScreen: React.FC = () => {
  const [selectedSport, setSelectedSport] = useState<SportType>('cricket');

  // --- Dynamic React Query Hook: Live Matches ---
  const {
    data: liveResponse,
    isLoading: loadingLive,
    refetch: refetchLive,
    isRefetching: refetchingLive,
  } = useQuery({
    queryKey: [QUERY_KEYS.MATCHES, 'live', selectedSport],
    queryFn: () => matchApi.getLiveMatches(selectedSport),
  });

  // --- Dynamic React Query Hook: Upcoming Matches ---
  const {
    data: upcomingResponse,
    isLoading: loadingUpcoming,
    refetch: refetchUpcoming,
  } = useQuery({
    queryKey: [QUERY_KEYS.MATCHES, 'upcoming', selectedSport],
    queryFn: () => matchApi.getUpcomingMatches(selectedSport),
  });

  const onRefresh = async () => {
    await Promise.all([refetchLive(), refetchUpcoming()]);
  };

  const liveMatches = liveResponse?.data || [];
  const upcomingMatches = upcomingResponse?.data || [];

  return (
    <ScreenContainer unsafe={false}>
      {/* Custom Dynamic Header */}
      <View style={styles.customHeader}>
        <View>
          <Text style={styles.greeting}>Live The Game</Text>
          <View style={styles.brandRow}>
             <Text style={styles.brand}>Sportz</Text>
             <Text style={[styles.brand, { color: colors.neon.blue }]}>Flex</Text>
          </View>
        </View>
        <TouchableOpacity style={styles.profileBell}>
           <Text style={{fontSize: 22}}>🔔</Text>
           <View style={styles.badgeDot} />
        </TouchableOpacity>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refetchingLive}
            onRefresh={onRefresh}
            tintColor={colors.neon.blue}
          />
        }
        contentContainerStyle={styles.scrollPad}
      >
        {/* Segmented Filter Bar */}
        <View style={styles.filterBar}>
          {(['cricket', 'football'] as SportType[]).map((s) => {
            const isActive = selectedSport === s;
            return (
              <TouchableOpacity
                key={s}
                activeOpacity={0.8}
                onPress={() => setSelectedSport(s)}
                style={styles.tabTouch}
              >
                {isActive ? (
                  <LinearGradient
                    colors={colors.gradient.primary as any}
                    start={{x:0,y:0}}
                    end={{x:1,y:0}}
                    style={styles.activeTab}
                  >
                    <Text style={styles.tabTextActive}>
                      {s === 'cricket' ? '🏏 CRICKET' : '⚽ FOOTBALL'}
                    </Text>
                  </LinearGradient>
                ) : (
                  <View style={styles.inactiveTab}>
                     <Text style={styles.tabTextInactive}>
                        {s === 'cricket' ? '🏏 Cricket' : '⚽ Football'}
                     </Text>
                  </View>
                )}
              </TouchableOpacity>
            );
          })}
        </View>

        {/* ----- LIVE NOW SECTION ----- */}
        <View style={styles.sectionHeader}>
           <Text style={styles.sectionTitle}>🔥 Happening Now</Text>
           <Text style={styles.sectionCount}>({liveMatches.length})</Text>
        </View>

        {loadingLive ? (
          <View style={styles.loaderBox}>
             <ActivityIndicator color={colors.neon.blue} />
          </View>
        ) : liveMatches.length > 0 ? (
           liveMatches.map((match) => (
             <LiveMatchCard key={match._id} match={match} />
           ))
        ) : (
          <View style={styles.emptyState}>
             <Text style={styles.emptyText}>No {selectedSport} matches live right now.</Text>
          </View>
        )}

        {/* ----- UPCOMING SCHEDULE SECTION ----- */}
        <View style={[styles.sectionHeader, {marginTop: spacing.xl}]}>
           <Text style={styles.sectionTitle}>📅 Schedule Next</Text>
        </View>

        {loadingUpcoming ? (
          <View style={styles.loaderBox}>
             <ActivityIndicator color={colors.neon.blue} />
          </View>
        ) : upcomingMatches.length > 0 ? (
           upcomingMatches.map((match) => (
             <View key={match._id} style={styles.upcomingRow}>
                <View style={styles.timeSlot}>
                   <Text style={styles.upcomingTime}>
                     {new Date(match.startTime).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                   </Text>
                   <Text style={styles.upcomingDate}>TODAY</Text>
                </View>
                <View style={styles.matchDetailBox}>
                   <Text style={styles.miniTourney}>{match.tournament}</Text>
                   <Text style={styles.upcomingTeams}>
                      {match.teamA.shortName} vs {match.teamB.shortName}
                   </Text>
                </View>
                <TouchableOpacity style={styles.remindBtn}>
                   <Text style={{fontSize: 16}}>🔔</Text>
                </TouchableOpacity>
             </View>
           ))
        ) : (
           <View style={styles.emptyState}>
              <Text style={styles.emptyText}>Check back soon for upcoming lineups.</Text>
           </View>
        )}
      </ScrollView>
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  scrollPad: {
    paddingBottom: spacing['6xl'],
  },
  customHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: layout.screenPadding,
    paddingTop: spacing.lg,
    paddingBottom: spacing.md,
  },
  greeting: {
    ...typography.labelSmall,
    color: colors.text.tertiary,
    letterSpacing: 1.5,
    fontWeight: '900',
  },
  brandRow: {
    flexDirection: 'row',
  },
  brand: {
    ...typography.h1,
    fontWeight: '900',
    fontSize: 28,
  },
  profileBell: {
    width: 45,
    height: 45,
    backgroundColor: colors.background.secondary,
    borderRadius: borderRadius.full,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.border.primary,
  },
  badgeDot: {
    position: 'absolute',
    top: 10,
    right: 10,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.neon.pink,
    borderWidth: 1.5,
    borderColor: colors.background.primary,
  },
  filterBar: {
    flexDirection: 'row',
    gap: spacing.md,
    paddingHorizontal: layout.screenPadding,
    marginVertical: spacing.xl,
  },
  tabTouch: {
    flex: 1,
  },
  activeTab: {
    height: 42,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  inactiveTab: {
    height: 42,
    borderRadius: 12,
    backgroundColor: colors.background.secondary,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.border.primary,
  },
  tabTextActive: {
    ...typography.labelMedium,
    color: colors.background.primary,
    fontWeight: '900',
  },
  tabTextInactive: {
    ...typography.labelMedium,
    color: colors.text.tertiary,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: layout.screenPadding,
    marginBottom: spacing.lg,
    gap: spacing.sm,
  },
  sectionTitle: {
    ...typography.h3,
    fontWeight: '900',
    color: colors.text.primary,
  },
  sectionCount: {
    ...typography.bodyMedium,
    color: colors.text.tertiary,
  },
  loaderBox: {
    height: 100,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyState: {
    padding: spacing.xl,
    alignItems: 'center',
    backgroundColor: colors.background.secondary,
    marginHorizontal: layout.screenPadding,
    borderRadius: borderRadius.md,
    borderWidth: 1,
    borderColor: 'dashed', // fake border simulated via logic
    borderStyle: 'dashed',
  },
  emptyText: {
    ...typography.bodySmall,
    color: colors.text.muted,
  },
  upcomingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.background.card,
    marginHorizontal: layout.screenPadding,
    borderRadius: borderRadius.lg,
    padding: spacing.md,
    marginBottom: spacing.md,
    borderLeftWidth: 3,
    borderLeftColor: colors.border.primary,
  },
  timeSlot: {
    paddingRight: spacing.md,
    borderRightWidth: 1,
    borderRightColor: 'rgba(255,255,255,0.05)',
    alignItems: 'center',
    minWidth: 70,
  },
  upcomingTime: {
    ...typography.bodyLarge,
    fontWeight: '800',
    color: colors.text.primary,
  },
  upcomingDate: {
    ...typography.captionSmall,
    color: colors.neon.green,
    fontWeight: '800',
  },
  matchDetailBox: {
    flex: 1,
    paddingLeft: spacing.md,
  },
  miniTourney: {
    ...typography.captionSmall,
    color: colors.text.tertiary,
    fontWeight: '800',
    letterSpacing: 1,
    marginBottom: 2,
  },
  upcomingTeams: {
    ...typography.h4,
    fontWeight: '700',
    color: colors.text.primary,
  },
  remindBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(0, 212, 255, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
  }
});
