// ============================================
// SportzFlex - StreamPlayer Component
// ============================================

import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
  Dimensions,
} from 'react-native';
import Video, { VideoRef, ResizeMode } from 'react-native-video';
import LinearGradient from 'react-native-linear-gradient';

import { colors, typography, spacing } from '../theme';

interface StreamPlayerProps {
  uri?: string;
  title?: string;
  onFullscreenPress?: () => void;
}

export const StreamPlayer: React.FC<StreamPlayerProps> = ({
  uri = 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8', // Sample HLS fallback
  title,
}) => {
  const videoRef = useRef<VideoRef>(null);
  
  const [isLoading, setIsLoading] = useState(true);
  const [paused, setPaused] = useState(false);
  const [showControls, setShowControls] = useState(true);

  // Auto hide controls effect placeholder
  const toggleControls = () => setShowControls((prev) => !prev);

  return (
    <View style={styles.container}>
      <TouchableOpacity
        activeOpacity={1}
        onPress={toggleControls}
        style={StyleSheet.absoluteFill}
      >
        <Video
          ref={videoRef}
          source={{ uri }}
          style={styles.video}
          resizeMode={ResizeMode.COVER}
          paused={paused}
          onLoadStart={() => setIsLoading(true)}
          onReadyForDisplay={() => setIsLoading(false)}
          repeat
        />
      </TouchableOpacity>

      {/* Loading State */}
      {isLoading && (
        <View style={[styles.absoluteCenter, { backgroundColor: 'rgba(0,0,0,0.6)' }]}>
           <ActivityIndicator color={colors.neon.blue} size="large" />
           <Text style={styles.loadingTxt}>PREPARING STREAM...</Text>
        </View>
      )}

      {/* Overlay UI Controls */}
      {showControls && !isLoading && (
        <View style={styles.overlay} pointerEvents="box-none">
          {/* Top Header Bar in video */}
          <LinearGradient
            colors={['rgba(0,0,0,0.8)', 'transparent']}
            style={styles.topBar}
          >
             <View style={styles.liveBadge}>
                <Text style={styles.badgeTxt}>LIVE</Text>
             </View>
             <Text style={styles.vidTitle} numberOfLines={1}>
               {title || "Live Stream"}
             </Text>
          </LinearGradient>

          {/* Center Play/Pause */}
          <TouchableOpacity 
             style={styles.centerAction}
             onPress={() => setPaused(!paused)}
          >
             <Text style={{fontSize: 40}}>
               {paused ? '▶️' : '⏸️'}
             </Text>
          </TouchableOpacity>

          {/* Bottom Action Bar */}
          <LinearGradient
            colors={['transparent', 'rgba(0,0,0,0.9)']}
            style={styles.bottomBar}
          >
             <View style={styles.controlRow}>
                <TouchableOpacity style={styles.iconBtn}>
                   <Text style={styles.ctrlIcon}>🔊</Text>
                </TouchableOpacity>
                
                <View style={{flex: 1}} />
                
                <TouchableOpacity style={styles.qualityBtn}>
                   <Text style={styles.qualityTxt}>1080p</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.iconBtn}>
                   <Text style={styles.ctrlIcon}>⛶</Text>
                </TouchableOpacity>
             </View>
          </LinearGradient>
        </View>
      )}
    </View>
  );
};

const { width } = Dimensions.get('window');
const ASPECT_RATIO = 16 / 9;
const PLAYER_HEIGHT = width / ASPECT_RATIO;

const styles = StyleSheet.create({
  container: {
    width: '100%',
    height: PLAYER_HEIGHT,
    backgroundColor: '#000',
  },
  video: {
    width: '100%',
    height: '100%',
  },
  absoluteCenter: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'center',
    alignItems: 'center',
    gap: spacing.md,
  },
  loadingTxt: {
    ...typography.labelSmall,
    color: colors.text.secondary,
    letterSpacing: 2,
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'space-between',
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: spacing.md,
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.xl,
    gap: spacing.sm,
  },
  liveBadge: {
    backgroundColor: colors.status.live,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 4,
  },
  badgeTxt: {
    ...typography.badge,
    color: '#FFF',
    fontSize: 9,
  },
  vidTitle: {
    ...typography.bodySmall,
    fontWeight: '800',
    color: '#FFF',
    flex: 1,
  },
  centerAction: {
    alignSelf: 'center',
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.2)',
  },
  bottomBar: {
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.md,
    paddingTop: spacing.xl,
  },
  controlRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  iconBtn: {
    padding: 4,
  },
  ctrlIcon: {
    fontSize: 18,
    color: '#FFF',
  },
  qualityBtn: {
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.5)',
    borderRadius: 4,
    paddingHorizontal: 6,
    paddingVertical: 2,
  },
  qualityTxt: {
    ...typography.badge,
    color: '#FFF',
  }
});
