// ============================================
// SportzFlex - Main Tab Navigator
// ============================================

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { colors, typography, layout } from '../theme';
import type { MainTabParamList } from '../types';

// Placeholder screens - will be replaced
import { HomeScreen } from '../screens/HomeScreen';

// Placeholder screens for tabs
const PlaceholderScreen: React.FC<{ name: string }> = ({ name }) => (
  <View style={styles.placeholder}>
    <Text style={styles.placeholderText}>{name}</Text>
  </View>
);

const ExploreScreen = () => <PlaceholderScreen name="Explore" />;
const RoomsScreen = () => <PlaceholderScreen name="Squad Rooms" />;
const FanZoneScreen = () => <PlaceholderScreen name="Fan Zone" />;
const ProfileScreen = () => <PlaceholderScreen name="Profile" />;

const Tab = createBottomTabNavigator<MainTabParamList>();

// Tab bar icon component
const TabIcon: React.FC<{ name: string; focused: boolean }> = ({ name, focused }) => {
  const iconMap: Record<string, string> = {
    Home: '🏠',
    Explore: '🔍',
    Rooms: '👥',
    FanZone: '🔥',
    Profile: '👤',
  };

  return (
    <View style={[styles.iconContainer, focused && styles.iconContainerActive]}>
      <Text style={styles.iconEmoji}>{iconMap[name] || '⚡'}</Text>
      {focused && <View style={styles.activeIndicator} />}
    </View>
  );
};

export const MainTabNavigator: React.FC = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarStyle: styles.tabBar,
        tabBarActiveTintColor: colors.neon.blue,
        tabBarInactiveTintColor: colors.text.tertiary,
        tabBarLabelStyle: styles.tabBarLabel,
        tabBarIcon: ({ focused }) => <TabIcon name={route.name} focused={focused} />,
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Explore" component={ExploreScreen} />
      <Tab.Screen name="Rooms" component={RoomsScreen} />
      <Tab.Screen name="FanZone" component={FanZoneScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
};

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: colors.background.secondary,
    borderTopColor: colors.border.primary,
    borderTopWidth: 1,
    height: layout.tabBarHeight,
    paddingBottom: 8,
    paddingTop: 8,
    elevation: 0,
  },
  tabBarLabel: {
    ...typography.captionSmall,
    fontWeight: '600',
    marginTop: 2,
  },
  iconContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    width: 40,
    height: 28,
  },
  iconContainerActive: {
    transform: [{ scale: 1.1 }],
  },
  iconEmoji: {
    fontSize: 20,
  },
  activeIndicator: {
    position: 'absolute',
    bottom: -4,
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: colors.neon.blue,
  },
  placeholder: {
    flex: 1,
    backgroundColor: colors.background.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  placeholderText: {
    ...typography.h2,
    color: colors.text.secondary,
  },
});
