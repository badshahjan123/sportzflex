// ============================================
// SportzFlex - Floating Reaction System
// ============================================

import React, { useState, useCallback, memo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
} from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withSequence,
  runOnJS,
  interpolate,
  Easing,
} from 'react-native-reanimated';

const { height } = Dimensions.get('window');

interface FloatingItemProps {
  id: string;
  emoji: string;
  startX: number;
  onComplete: (id: string) => void;
}

// The atomic component that animates upward and cleans itself up
const FloatingEmojiItem = memo(({ id, emoji, startX, onComplete }: FloatingItemProps) => {
  const translateY = useSharedValue(0);
  const opacity = useSharedValue(1);
  
  // Pre-calculate subtle random swing to side
  const randomSwing = Math.random() * 40 - 20; 
  const randomDuration = 1500 + Math.random() * 500;

  React.useEffect(() => {
    // Animate UP and FADE
    translateY.value = withTiming(-300, { duration: randomDuration, easing: Easing.out(Easing.quad) });
    
    opacity.value = withSequence(
      withTiming(1, { duration: randomDuration * 0.5 }),
      withTiming(0, { duration: randomDuration * 0.5 }, () => {
        runOnJS(onComplete)(id); // Unmount safety callback
      })
    );
  }, []);

  const animatedStyle = useAnimatedStyle(() => {
    // Add randomized lateral drift during ascent
    const currentDrift = interpolate(translateY.value, [0, -300], [0, randomSwing]);
    
    return {
      transform: [
        { translateY: translateY.value },
        { translateX: currentDrift },
        // Small scaling pulse on launch
        { scale: interpolate(translateY.value, [0, -50], [0.5, 1.2]) }
      ],
      opacity: opacity.value,
    };
  });

  return (
    <Animated.View
      style={[
        styles.emojiContainer,
        { left: startX },
        animatedStyle
      ]}
    >
      <Text style={styles.emojiTxt}>{emoji}</Text>
    </Animated.View>
  );
});

// The Master Component hosting the field of animations
export const ReactionOverlayField = React.forwardRef((props, ref) => {
  const [items, setItems] = useState<{ id: string; emoji: string; x: number }[]>([]);

  // Public function exposed to parent to spawn an emoji
  const trigger = useCallback((emoji: string) => {
    const id = Math.random().toString(36).substring(7);
    const randomX = 40 + Math.random() * 100; // Spawn area logic

    setItems(prev => [...prev, { id, emoji, x: randomX }]);
  }, []);

  // Use imperativeref handle expose to parent
  React.useImperativeHandle(ref, () => ({
    spawn: (emoji: string) => trigger(emoji)
  }));

  const handleComplete = useCallback((finishedId: string) => {
    setItems(prev => prev.filter(i => i.id !== finishedId));
  }, []);

  return (
    <View style={StyleSheet.absoluteFill} pointerEvents="none">
      {items.map(item => (
        <FloatingEmojiItem
          key={item.id}
          id={item.id}
          emoji={item.emoji}
          startX={item.x}
          onComplete={handleComplete}
        />
      ))}
    </View>
  );
});

const styles = StyleSheet.create({
  emojiContainer: {
    position: 'absolute',
    bottom: 60, // Start just above composer
    zIndex: 999,
  },
  emojiTxt: {
    fontSize: 26,
    textShadowColor: 'rgba(0,0,0,0.5)',
    textShadowOffset: {width: 1, height: 1},
    textShadowRadius: 2,
  }
});
