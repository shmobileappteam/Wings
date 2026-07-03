import React, { useState } from 'react';
import { View, ScrollView, TextInput, Pressable, StyleSheet } from 'react-native';
import { Bot, Phone, Send } from 'lucide-react-native';
//-----
import { SafeAreaWrapper, Typography } from '../../../atomComponents';
import ScreenHeader from '../../../components/common/ScreenHeader';
import ChatBubble from '../../../components/common/ChatBubble';
import { COLORS, RADIUS } from '../../../globalStyle/Theme';
import Sizer from '../../../helpers/Sizer';

const SUPPORT_MESSAGES = [
  { me: false, text: "Hi Jessica! I'm Ava from the Wings support team 💜 How can I help?" },
  { me: true, text: 'Hi! I want to upgrade to Premium+ but the trial keeps failing.' },
  { me: false, text: 'I see your trial on file. Let me get this sorted in 2 minutes.' },
];

const SupportOption = ({ Icon, label, sub }) => (
  <View style={styles.optionCard}>
    <View style={styles.optionIcon}>
      <Icon size={Sizer.hSize(18)} color={COLORS.primary} strokeWidth={2} />
    </View>
    <Typography fFamily="interSemiBold600" size={14} mT={8}>
      {label}
    </Typography>
    <Typography size={12} color={COLORS.mutedForeground} mT={2}>
      {sub}
    </Typography>
  </View>
);

const SupportScreen = ({ navigation }) => {
  const [message, setMessage] = useState('');

  return (
    <SafeAreaWrapper isPadding={false} bgColor={COLORS.muted}>
      <ScreenHeader
        title="Live Support"
        onBack={() => navigation.goBack()}
        right={
          <View style={styles.onlineBadge}>
            <View style={styles.onlineDot} />
            <Typography size={12} color={COLORS.success}>
              Online
            </Typography>
          </View>
        }
      />

      <View style={styles.optionsRow}>
        <SupportOption Icon={Bot} label="Chat with us" sub="Avg. 2 min reply" />
        <SupportOption Icon={Phone} label="Call back" sub="Mon–Fri 9–6 ET" />
      </View>

      <ScrollView
        style={styles.messages}
        contentContainerStyle={styles.messagesContent}
        showsVerticalScrollIndicator={false}>
        {SUPPORT_MESSAGES.map((msg, index) => (
          <ChatBubble key={index} text={msg.text} isMe={msg.me} />
        ))}
      </ScrollView>

      <View style={styles.inputWrap}>
        <TextInput
          placeholder="Type a message…"
          placeholderTextColor={COLORS.mutedForeground}
          value={message}
          onChangeText={setMessage}
          style={styles.input}
        />
        <Pressable style={styles.sendBtn}>
          <Send size={Sizer.hSize(16)} color={COLORS.primaryForeground} strokeWidth={2} />
        </Pressable>
      </View>
    </SafeAreaWrapper>
  );
};

export default SupportScreen;

const styles = StyleSheet.create({
  onlineBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Sizer.hSize(4),
  },
  onlineDot: {
    width: Sizer.hSize(8),
    height: Sizer.hSize(8),
    borderRadius: Sizer.hSize(4),
    backgroundColor: COLORS.success,
  },
  optionsRow: {
    flexDirection: 'row',
    gap: Sizer.hSize(8),
    padding: Sizer.hSize(12),
  },
  optionCard: {
    flex: 1,
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.xl,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: Sizer.hSize(16),
  },
  optionIcon: {
    width: Sizer.hSize(36),
    height: Sizer.hSize(36),
    borderRadius: RADIUS.full,
    backgroundColor: COLORS.primaryMuted,
    alignItems: 'center',
    justifyContent: 'center',
  },
  messages: {
    flex: 1,
  },
  messagesContent: {
    padding: Sizer.hSize(16),
    paddingBottom: Sizer.vSize(8),
  },
  inputWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Sizer.hSize(8),
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: COLORS.border,
    backgroundColor: COLORS.card,
    padding: Sizer.hSize(12),
  },
  input: {
    flex: 1,
    backgroundColor: COLORS.muted,
    borderRadius: RADIUS.full,
    paddingHorizontal: Sizer.hSize(16),
    paddingVertical: Sizer.vSize(10),
    fontSize: Sizer.fS(14),
    color: COLORS.foreground,
  },
  sendBtn: {
    width: Sizer.hSize(40),
    height: Sizer.hSize(40),
    borderRadius: RADIUS.full,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
