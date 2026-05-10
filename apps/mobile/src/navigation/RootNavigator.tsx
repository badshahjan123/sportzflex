import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { View, Text } from 'react-native';

export type RootStackParamList = {
  Splash: undefined;
  Main: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

// Minimal placeholder purely for navigation container boot testing
const SkeletonScreen = () => (
  <View className="flex-1 justify-center items-center bg-black">
    <Text className="text-primary text-xl font-bold">SportzFlex Active</Text>
  </View>
);

export const RootNavigator = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Splash" component={SkeletonScreen} />
    </Stack.Navigator>
  );
};
