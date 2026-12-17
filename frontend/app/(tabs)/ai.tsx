import React, { useRef, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { darkColors } from '../../constants/colors';
import { Header } from '../../components/common/Header';
import { AIMessage } from '../../components/ai/AIMessage';
import { QuickPrompts } from '../../components/ai/QuickPrompts';
import { ChatInput } from '../../components/ai/ChatInput';
import { useAIStore } from '../../store/aiStore';

export default function AICoachScreen() {
  const { messages, quickPrompts, isThinking, sendMessage } = useAIStore();
  const flatListRef = useRef<FlatList>(null);

  useEffect(() => {
    if (messages.length > 0) {
      setTimeout(() => {
        flatListRef.current?.scrollToEnd({ animated: true });
      }, 100);
    }
  }, [messages.length, isThinking]);

  return (
    <SafeAreaView style={styles.container}>
      {/* Custom AI Header */}
      <View style={styles.header}>
        <View style={styles.robotAvatar}>
          <Text style={styles.avatarEmoji}>🤖</Text>
        </View>
        <View>
          <Text style={styles.headerTitle}>MYFIT AI</Text>
          <Text style={styles.headerSub}>Your personal fitness assistant</Text>
        </View>
      </View>

      {/* Chat Messages List */}
      <FlatList
        ref={flatListRef}
        data={messages}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <AIMessage message={item} />}
        contentContainerStyle={styles.messageList}
        ListFooterComponent={
          isThinking ? (
            <View style={styles.thinkingBox}>
              <ActivityIndicator size="small" color={darkColors.secondaryAccent} />
              <Text style={styles.thinkingText}>MYFIT AI is analyzing your telemetry...</Text>
            </View>
          ) : null
        }
      />

      {/* Quick Prompts Chips */}
      <QuickPrompts prompts={quickPrompts} onSelect={(prompt) => sendMessage(prompt)} />

      {/* Chat Input Bar */}
      <ChatInput onSend={(text) => sendMessage(text)} disabled={isThinking} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: darkColors.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: darkColors.border,
  },
  robotAvatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(108, 99, 255, 0.15)',
    borderWidth: 1.5,
    borderColor: darkColors.primaryAccent,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarEmoji: {
    fontSize: 22,
  },
  headerTitle: {
    color: darkColors.textPrimary,
    fontSize: 18,
    fontWeight: '800',
    letterSpacing: -0.3,
  },
  headerSub: {
    color: darkColors.textSecondary,
    fontSize: 12,
    marginTop: 2,
  },
  messageList: {
    paddingVertical: 12,
  },
  thinkingBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 24,
    paddingVertical: 8,
  },
  thinkingText: {
    color: darkColors.textMuted,
    fontSize: 12,
    fontStyle: 'italic',
  },
});
