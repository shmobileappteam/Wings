import React from 'react';
import { View, FlatList, TextInput, StyleSheet } from 'react-native';
//-----
import { SafeAreaWrapper, Typography } from '../../../atomComponents';
import ScreenHeader from '../../../components/common/ScreenHeader';
import ChatBubble from '../../../components/common/ChatBubble';
import { COLORS } from '../../../globalStyle/Theme';
import Sizer from '../../../helpers/Sizer';
import { chats, chatThreads } from '../../../constants/mockData';

const ChatDetailScreen = ({ route, navigation }) => {
  const chatId = route.params?.chatId ?? 'c1';
  const chat = chats.find(c => c.id === chatId) ?? chats[0];
  const messages = chatThreads[chatId] ?? chatThreads.c1;

  return (
    <SafeAreaWrapper isPadding={false} bgColor={COLORS.muted}>
      <ScreenHeader title={chat.person.name} onBack={() => navigation.goBack()} />
      <FlatList
        data={messages}
        keyExtractor={(_, index) => String(index)}
        renderItem={({ item }) => <ChatBubble text={item.text} isMe={item.me} />}
        contentContainerStyle={styles.messages}
        showsVerticalScrollIndicator={false}
      />
      <View style={styles.inputWrap}>
        <TextInput
          placeholder="Write a message…"
          placeholderTextColor={COLORS.mutedForeground}
          style={styles.input}
        />
      </View>
    </SafeAreaWrapper>
  );
};

export default ChatDetailScreen;

const styles = StyleSheet.create({
  messages: {
    padding: Sizer.hSize(16),
    paddingBottom: Sizer.vSize(8),
  },
  inputWrap: {
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: COLORS.border,
    padding: Sizer.hSize(12),
    backgroundColor: COLORS.card,
  },
  input: {
    backgroundColor: COLORS.muted,
    borderRadius: 999,
    paddingHorizontal: Sizer.hSize(16),
    paddingVertical: Sizer.vSize(10),
    fontSize: Sizer.fS(14),
    color: COLORS.foreground,
  },
});
