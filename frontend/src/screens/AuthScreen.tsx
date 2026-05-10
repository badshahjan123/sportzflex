// ============================================
// SportzFlex - Final Auth Screen
// ============================================

import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ImageBackground,
  Dimensions,
  Alert,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import LinearGradient from 'react-native-linear-gradient';

import { colors, typography, spacing, layout } from '../theme';
import { useAuthStore } from '../store';
import { ScreenContainer, GradientButton } from '../components';
import type { RootStackParamList } from '../types';

type AuthNav = NativeStackNavigationProp<RootStackParamList, 'Auth'>;
const { height } = Dimensions.get('window');

export const AuthScreen: React.FC = () => {
  const navigation = useNavigation<AuthNav>();
  const { loginAsGuest, isLoading, error, clearError } = useAuthStore();

  const handleGuestLogin = async () => {
    try {
      const deviceId = `dev_${Date.now()}`;
      await loginAsGuest(deviceId, 'SquadFan');
      navigation.reset({ index: 0, routes: [{ name: 'Main' }] });
    } catch (err: any) {
      Alert.alert("Error", err?.message || "Failed to login");
    }
  };

  const handleGoogleLogin = () => {
     Alert.alert("Beta", "Google One-Tap integration requires real device keystores. Use Guest Login for beta walkthrough.");
  };

  return (
    <ScreenContainer unsafe style={styles.flexContainer}>
      {/* Hero Top Ambient Area (Visual anchor) */}
      <View style={styles.heroSection}>
        <LinearGradient 
           colors={[colors.background.primary, 'transparent', 'rgba(0,0,0,0.8)', colors.background.primary]}
           style={styles.visualMask}
        />
        <View style={styles.brandCluster}>
          <Text style={styles.emojiHuge}>🔥</Text>
          <Text style={styles.title}>Step Into The</Text>
          <Text style={[styles.title, { color: colors.neon.blue }]}>Stadium.</Text>
        </View>
      </View>

      {/* Action Sheet Area */}
      <View style={styles.sheet}>
         <Text style={styles.welcome}>THE NEXT LEVEL OF FANDOM</Text>
         <Text style={styles.sub}>Stream live cricket & football, jump into squad watch parties, and fight real-time battles for your city's territory.</Text>

         {error && (
           <View style={styles.errorRibbon}>
              <Text style={styles.errorTxt}>{error}</Text>
           </View>
         )}

         <View style={styles.actionsGroup}>
            <GradientButton 
              variant="primary"
              title="CONTINUE WITH GOOGLE"
              onPress={handleGoogleLogin}
              style={styles.mainBtn}
            />

            <GradientButton 
              outline
              variant="secondary"
              title="EXPLORE AS GUEST"
              onPress={handleGuestLogin}
              loading={isLoading}
              style={styles.secondaryBtn}
            />
         </View>

         <Text style={styles.legal}>
           By entering, you agree to the rules of the Arena. No toxicity tolerated.
         </Text>
      </View>
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  flexContainer: {
    flex: 1,
    backgroundColor: colors.background.primary,
  },
  heroSection: {
    height: height * 0.45,
    justifyContent: 'flex-end',
    paddingBottom: spacing.xl,
    backgroundColor: '#050508',
  },
  visualMask: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 0,
  },
  brandCluster: {
    paddingHorizontal: layout.screenPadding,
    zIndex: 1,
  },
  emojiHuge: {
    fontSize: 48,
    marginBottom: spacing.sm,
  },
  title: {
    ...typography.displayMedium,
    lineHeight: 42,
    fontWeight: '900',
  },
  sheet: {
    flex: 1,
    backgroundColor: colors.background.primary,
    paddingHorizontal: layout.screenPadding,
    paddingTop: spacing.lg,
  },
  welcome: {
    ...typography.labelMedium,
    color: colors.neon.purple,
    fontWeight: '900',
    letterSpacing: 1.5,
    marginBottom: spacing.sm,
  },
  sub: {
    ...typography.bodyLarge,
    color: colors.text.secondary,
    lineHeight: 24,
    marginBottom: spacing['3xl'],
  },
  errorRibbon: {
    backgroundColor: 'rgba(255, 71, 87, 0.15)',
    padding: spacing.md,
    borderRadius: 8,
    marginBottom: spacing.xl,
    borderLeftWidth: 4,
    borderLeftColor: colors.status.live,
  },
  errorTxt: {
    ...typography.bodySmall,
    color: colors.text.error,
  },
  actionsGroup: {
    gap: spacing.md,
    marginBottom: spacing['3xl'],
  },
  mainBtn: {
     // Additional styling handled by GradientButton variant
  },
  secondaryBtn: {
    // Styled via outline variant
  },
  legal: {
    textAlign: 'center',
    ...typography.captionSmall,
    color: colors.text.muted,
    marginTop: 'auto',
    marginBottom: 30,
    paddingHorizontal: 20,
  }
});
