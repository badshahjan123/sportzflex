// ============================================
// SportzFlex - Final Match Screen (Arena)
// ============================================

import React, { useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useQuery } from '@tanstack/react-query';

import { colors, typography, spacing, layout } from '../theme';
import { 
  ScreenContainer, 
  StreamPlayer, 
  LiveChatOverlay, 
  FanBattleMeter, 
  ReactionOverlayField 
} from '../components';
import { matchApi } from '../api';
import { QUERY_KEYS } from '../constants';
import { socketService } from '../services';
import type { RootStackParamList } from '../types';

type Props = NativeStackScreenProps<RootStackParamList, 'MatchScreen'>;

export const MatchScreen: React.FC<Props> = ({ route, navigation }) => {
  const { matchId } = route.params;
  const reactionRef = React.useRef<any>(null);

  // 1. Fetch specific match details

  const { data: matchResponse, isLoading, isError } = useQuery({
    queryKey: [QUERY_KEYS.MATCHES, matchId],
    queryFn: () => matchApi.getMatchById(matchId),
    staleTime: 0, // We always want fresh dynamic link
  });

  const match = matchResponse?.data;

  // 2. Real-Time Channel Lifecycle Management
  useEffect(() => {
     if (!matchId) return;

     // Explicitly register presence in this Match's live socket channel
     socketService.connect().then(() => {
        socketService.joinMatch(matchId);
        console.log(`[Arena] Entered Live Match Socket Stream: ${matchId}`);
     });

     // Listen for incoming global reaction events broadcasted from server
     const handleGlobalReaction = (payload: any) => {
        // Trigger the high-perf visual effect for other users' inputs too!
        reactionRef.current?.spawn(payload.emoji);
     };
     socketService.on('reaction:broadcast', handleGlobalReaction);

     return () => {
        // Teardown: Unregister socket listeners for this room on cleanup
        socketService.off('reaction:broadcast', handleGlobalReaction);
        socketService.leaveMatch(matchId);
        console.log(`[Arena] Exited Match Stream: ${matchId}`);
     };
  }, [matchId]);

  const handleEmojiTrigger = (emoji: string) => {
     // 1. Visually trigger local high-perf animation immediately (Lag-free UX)
     reactionRef.current?.spawn(emoji);
     // 2. Broadcast to other users via throttled socket flow
     socketService.sendReaction(matchId, emoji);
  };

  if (isLoading) {

    return (
      <ScreenContainer unsafe style={styles.loaderContainer}>
         <ActivityIndicator color={colors.neon.blue} size="large" />
         <Text style={styles.loaderTxt}>INITIALIZING STREAM ARENA...</Text>
      </ScreenContainer>
    );
  }

  if (isError || !match) {
    return (
      <ScreenContainer style={styles.loaderContainer}>
         <Text style={styles.errorTxt}>Match Data Unavailable</Text>
         <TouchableOpacity 
            style={styles.backBtn}
            onPress={() => navigation.goBack()}
         >
            <Text style={{color: '#000', fontWeight: '800'}}>GO BACK</Text>
         </TouchableOpacity>
      </ScreenContainer>
    );
  }

  return (
    <ScreenContainer unsafe style={styles.mainContainer}>
       {/* LAYER 1: Core Stream Player (Locked aspect ratio) */}
       <StreamPlayer 
         title={match.tournament} 
         uri={match.streamServers && match.streamServers.length > 0 ? match.streamServers[0].url : undefined}
       />

       {/* LAYER 2: Realtime Mini-Scoreboard Ribbon */}
       <View style={styles.scoreRibbon}>
          <View style={styles.scoreBox}>
             <Text style={styles.emojiLogo}>{match.teamA.logo}</Text>
             <Text style={styles.scoreScore}>{match.scoreA || '0'}</Text>
          </View>

          <View style={styles.vsDiv}>
             <Text style={styles.vsTxt}>VS</Text>
             <View style={styles.liveIndicator}>
                <View style={styles.pulsingDot} />
             </View>
          </View>

          <View style={[styles.scoreBox, { alignItems: 'flex-end' }]}>
             <Text style={styles.scoreScore}>{match.scoreB || '0'}</Text>
             <Text style={styles.emojiLogo}>{match.teamB.logo}</Text>
          </View>
       </View>

       {/* LAYER 2.5: Interactive Realtime Battle Meter */}
       <FanBattleMeter 
         teamAName={match.teamA.shortName}
         teamBName={match.teamB.shortName}
         teamAPercent={54} // Currently static placeholder, will tie to socketState next
       />

       {/* LAYER 3: Engagement Area (Tab Switcher for Chat vs Stats) */}

       <View style={styles.engagementTabs}>
          <TouchableOpacity style={styles.activeEngagementTab}>
             <Text style={styles.tabTxt}>💬 LIVE CHAT</Text>
             <View style={styles.tabUnderline} />
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.inactiveEngagementTab}>
             <Text style={[styles.tabTxt, { color: colors.text.muted }]}>📊 STATS</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.inactiveEngagementTab}>
             <Text style={[styles.tabTxt, { color: colors.text.muted }]}>👥 SQUAD</Text>
          </TouchableOpacity>
       </View>

       {/* LAYER 4: Functional Scrolling Overlay System */}
       <View style={styles.dynamicContentContainer}>
          <LiveChatOverlay 
            matchId={matchId} 
            onEmojiTrigger={handleEmojiTrigger} 
          />
          
          {/* ABSOLUTE OVERLAY: Reanimated Floating field container */}
          <ReactionOverlayField ref={reactionRef} />
       </View>



    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    backgroundColor: colors.background.primary,
  },
  loaderContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.background.primary,
  },
  loaderTxt: {
    ...typography.labelMedium,
    color: colors.text.tertiary,
    marginTop: spacing.md,
    letterSpacing: 1.5,
  },
  errorTxt: {
    ...typography.h3,
    color: colors.text.error,
    marginBottom: spacing.xl,
  },
  backBtn: {
    backgroundColor: colors.neon.blue,
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.md,
    borderRadius: 8,
  },
  scoreRibbon: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: colors.background.secondary,
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.border.primary,
  },
  scoreBox: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  emojiLogo: {
    fontSize: 24,
  },
  scoreScore: {
    ...typography.h2,
    fontWeight: '900',
    color: colors.text.primary,
  },
  vsDiv: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  vsTxt: {
    ...typography.badge,
    color: colors.text.tertiary,
    letterSpacing: 1,
  },
  liveIndicator: {
    marginTop: 2,
  },
  pulsingDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: colors.status.live,
  },
  engagementTabs: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.04)',
  },
  activeEngagementTab: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: spacing.md,
  },
  inactiveEngagementTab: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: spacing.md,
  },
  tabTxt: {
    ...typography.labelSmall,
    color: colors.text.primary,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  tabUnderline: {
    position: 'absolute',
    bottom: 0,
    width: '40%',
    height: 2,
    backgroundColor: colors.neon.blue,
  },
  dynamicContentContainer: {
    flex: 1,
    backgroundColor: '#050508', // Slightly darker background for immersion
  }
});
