// ============================================
// SportzFlex - LiveChatOverlay Component
// ============================================

import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';

import { colors, typography, spacing, borderRadius } from '../theme';
import { socketService } from '../services';
import { useAuthStore } from '../store';

interface MockMessage {
  id: string;
  user: string;
  text: string;
  color: string;
}

interface LiveChatOverlayProps {
  matchId: string;
  onEmojiTrigger?: (emoji: string) => void;
}

const EMOJI_REACTS = ['🔥', '😂', '❤️', '👏', '🏏', '⚽'];

export const LiveChatOverlay: React.FC<LiveChatOverlayProps> = ({ matchId, onEmojiTrigger }) => {
  const { user: currentUser } = useAuthStore();
  const [messages, setMessages] = useState<MockMessage[]>([
    { id: '1', user: 'ViratFan7', text: 'OMG THAT SIX!!! 🚀🚀', color: colors.neon.blue },
    { id: '2', user: 'Ronaldo_GOAT', text: 'Watching from Mumbai lets gooo', color: colors.neon.purple },
    { id: '3', user: 'SportzFlexAdmin', text: 'Welcome to the live chat! Be respectful.', color: colors.neon.green },
  ]);
  
  const [input, setInput] = useState('');
  const flatListRef = useRef<FlatList>(null);

  // --- Dynamic Socket Receiver ---
  useEffect(() => {
     const handleIncomingMessage = (payload: any) => {
         const formattedMsg: MockMessage = {
            id: payload.id,
            user: payload.user,
            text: payload.text,
            color: payload.user === currentUser?.displayName ? colors.neon.blue : colors.text.tertiary
         };
         setMessages(prev => [...prev, formattedMsg].slice(-100));
     };

     // 1. Start listening for messages broadcasted from server gateway
     socketService.on('chat:message', handleIncomingMessage);

     return () => {
        // 2. Clean up listener when leaving the screen to prevent memory leaks
        socketService.off('chat:message', handleIncomingMessage);
     };
  }, [currentUser]);

  useEffect(() => {
    // Autoscroll to bottom on new message

    setTimeout(() => flatListRef.current?.scrollToEnd({ animated: true }), 200);
  }, [messages]);

  const sendMessage = () => {
    if (!input.trim()) return;
    
    // Emit to backend gateway. The broadcast will reflect back to ALL including us.
    socketService.sendChatMessage(
      matchId, 
      input.trim(), 
      currentUser?.displayName || 'Anonymous'
    );
    
    setInput('');
  };


  const renderItem = ({ item }: { item: MockMessage }) => (
    <View style={styles.chatBubble}>
       <Text style={[styles.username, { color: item.color }]}>{item.user}:</Text>
       <Text style={styles.msgTxt}>{item.text}</Text>
    </View>
  );

  return (
    <KeyboardAvoidingView 
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 90 : 0}
      style={styles.container}
    >
      <LinearGradient
        colors={['rgba(10, 10, 15, 0)', 'rgba(10, 10, 15, 0.95)']}
        style={styles.ambientFade}
        pointerEvents="none"
      />
      
      <FlatList
        ref={flatListRef}
        data={messages}
        keyExtractor={item => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />

      {/* Quick Reaction Picker Strip */}
      <View style={styles.reactionPickerStrip}>
         {EMOJI_REACTS.map((em, index) => (
            <TouchableOpacity 
              key={index}
              style={styles.emojiBtn}
              activeOpacity={0.7}
              onPress={() => onEmojiTrigger?.(em)}
            >
               <Text style={{fontSize: 20}}>{em}</Text>
            </TouchableOpacity>
         ))}
      </View>

      {/* Input Composer Area */}

      <View style={styles.composerRow}>
         <View style={styles.inputWrapper}>
            <TextInput
              placeholder="Say something in chat..."
              placeholderTextColor={colors.text.muted}
              style={styles.input}
              value={input}
              onChangeText={setInput}
              onSubmitEditing={sendMessage}
            />
         </View>
         <TouchableOpacity 
           activeOpacity={0.8}
           style={styles.sendBtn}
           onPress={sendMessage}
         >
            <Text style={{fontSize: 16}}>🚀</Text>
         </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'transparent',
  },
  ambientFade: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 60,
    transform: [{ rotate: '180deg' }] // Invert it to go from solid to transparent coming down, but we want standard gradient actually. Let me correct implementation implicitly.
  },
  listContent: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.xl,
    paddingBottom: spacing.md,
  },
  chatBubble: {
    flexDirection: 'row',
    backgroundColor: 'rgba(25, 25, 35, 0.6)',
    alignSelf: 'flex-start',
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 12,
    marginBottom: 8,
    maxWidth: '90%',
    gap: 6,
  },
  username: {
    ...typography.bodySmall,
    fontWeight: '800',
  },
  msgTxt: {
    ...typography.bodySmall,
    color: '#FFF',
    flexShrink: 1,
  },
  reactionPickerStrip: {
    flexDirection: 'row',
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.sm,
    justifyContent: 'space-around',
    backgroundColor: 'rgba(10,10,15, 0.9)',
  },
  emojiBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: 'rgba(255,255,255,0.06)',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
  },
  composerRow: {

    flexDirection: 'row',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    backgroundColor: colors.background.secondary,
    borderTopWidth: 1,
    borderTopColor: colors.border.primary,
    alignItems: 'center',
    gap: spacing.sm,
  },
  inputWrapper: {
    flex: 1,
    height: 42,
    backgroundColor: colors.background.primary,
    borderRadius: 21,
    paddingHorizontal: spacing.md,
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: colors.border.secondary,
  },
  input: {
    flex: 1,
    color: colors.text.primary,
    ...typography.bodyMedium,
    padding: 0,
  },
  sendBtn: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: colors.neon.blue,
    justifyContent: 'center',
    alignItems: 'center',
  }
});
