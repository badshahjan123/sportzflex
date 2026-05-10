// ============================================
// SportzFlex - Final Splash Screen
// ============================================

import React, { useEffect } from 'react';
import { View, Text, StyleSheet, Animated, Dimensions } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import LinearGradient from 'react-native-linear-gradient';

import { colors, typography, spacing } from '../theme';
import { useAuthStore } from '../store';
import { ScreenContainer } from '../components';
import type { RootStackParamList } from '../types';

type SplashNav = NativeStackNavigationProp<RootStackParamList, 'Splash'>;
const { height } = Dimensions.get('window');

export const SplashScreen: React.FC = () => {
  const navigation = useNavigation<SplashNav>();
  const { initialize, isAuthenticated, isInitialized } = useAuthStore();
  
  const fadeAnim = React.useRef(new Animated.Value(0)).current;
  const scaleAnim = React.useRef(new Animated.Value(0.9)).current;
  const barWidth = React.useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Sequential reveal animation
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 1000,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        friction: 8,
        tension: 30,
        useNativeDriver: true,
      }),
      Animated.timing(barWidth, {
        toValue: 1,
        duration: 2000,
        useNativeDriver: false, // Layout props animation
      })
    ]).start();

    initialize();
  }, []);

  useEffect(() => {
    if (!isInitialized) return;

    // Give splash at least 2 seconds to look premium
    const timer = setTimeout(() => {
      if (isAuthenticated) {
        navigation.reset({ index: 0, routes: [{ name: 'Main' }] });
      } else {
        navigation.reset({ index: 0, routes: [{ name: 'Auth' }] });
      }
    }, 2200);

    return () => clearTimeout(timer);
  }, [isInitialized, isAuthenticated, navigation]);

  const widthInterp = barWidth.interpolate({
    inputRange: [0, 1],
    outputRange: ['0%', '100%']
  });

  return (
    <ScreenContainer unsafe style={styles.wrapper}>
      {/* Subtle top ambient glow */}
      <LinearGradient 
        colors={['rgba(0, 212, 255, 0.15)', 'rgba(0, 0, 0, 0)']}
        style={styles.ambient}
      />

      <Animated.View
        style={[
          styles.mainContent,
          { opacity: fadeAnim, transform: [{ scale: scaleAnim }] }
        ]}
      >
        <View style={styles.logoCircle}>
          <Text style={styles.logoIcon}>⚡</Text>
        </View>
        
        <Text style={styles.title}>SPORTZFLEX</Text>
        
        <View style={styles.taglineWrapper}>
          <Text style={styles.tagline}>WATCH</Text>
          <View style={styles.dot} />
          <Text style={styles.tagline}>REACT</Text>
          <View style={styles.dot} />
          <Text style={[styles.tagline, { color: colors.neon.blue }]}>FLEX</Text>
        </View>
      </Animated.View>

      <View style={styles.loaderTrack}>
        <Animated.View style={[styles.loaderFill, { width: widthInterp }]}>
           <LinearGradient 
             colors={colors.gradient.primary as any}
             start={{x:0, y:0}}
             end={{x:1, y:0}}
             style={StyleSheet.absoluteFill}
           />
        </Animated.View>
      </View>
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
    backgroundColor: colors.background.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  ambient: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: height * 0.4,
  },
  mainContent: {
    alignItems: 'center',
  },
  logoCircle: {
    width: 110,
    height: 110,
    borderRadius: 55,
    backgroundColor: colors.background.secondary,
    borderWidth: 1.5,
    borderColor: 'rgba(0, 212, 255, 0.3)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing['2xl'],
    // Subtle shadow
    shadowColor: colors.neon.blue,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 20,
    elevation: 10,
  },
  logoIcon: {
    fontSize: 54,
  },
  title: {
    ...typography.displayLarge,
    color: '#FFFFFF',
    letterSpacing: 2,
  },
  taglineWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: spacing.md,
    gap: spacing.sm,
  },
  tagline: {
    ...typography.labelLarge,
    color: colors.text.tertiary,
    fontWeight: '800',
    letterSpacing: 2,
  },
  dot: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: colors.border.primary,
  },
  loaderTrack: {
    position: 'absolute',
    bottom: 80,
    width: 180,
    height: 4,
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderRadius: 2,
    overflow: 'hidden',
  },
  loaderFill: {
    height: '100%',
    borderRadius: 2,
  }
});
