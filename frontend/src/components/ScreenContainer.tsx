// ============================================
// SportzFlex - Reusable Container System
// ============================================

import React from 'react';
import {
  View,
  StatusBar,
  StyleSheet,
  ViewStyle,
  SafeAreaView,
} from 'react-native';
import { colors } from '../theme';

interface ScreenContainerProps {
  children: React.ReactNode;
  style?: ViewStyle;
  unsafe?: boolean;
  backgroundColor?: string;
  barStyle?: 'light-content' | 'dark-content';
}

export const ScreenContainer: React.FC<ScreenContainerProps> = ({
  children,
  style,
  unsafe = false,
  backgroundColor = colors.background.primary,
  barStyle = 'light-content',
}) => {
  const Container = unsafe ? View : SafeAreaView;

  return (
    <View style={[styles.base, { backgroundColor }]}>
      <StatusBar
        barStyle={barStyle}
        backgroundColor="transparent"
        translucent
      />
      <Container style={[styles.base, style]}>
        {children}
      </Container>
    </View>
  );
};

const styles = StyleSheet.create({
  base: {
    flex: 1,
  },
});
