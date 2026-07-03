import React from 'react';
import { View, Image, Pressable, StyleSheet } from 'react-native';
import { Typography } from '../../atomComponents';
import { COLORS, RADIUS } from '../../globalStyle/Theme';
import Sizer from '../../helpers/Sizer';

const ChatRow = ({ chat, onPress }) => {
  const isUnread = chat.unread > 0;

  return (
    <Pressable style={styles.row} onPress={onPress}>
      <Image source={chat.person.avatar} style={styles.avatar} />
      <View style={styles.content}>
        <View style={styles.topLine}>
          <Typography
            size={14}
            fFamily="interSemiBold600"
            numberOfLines={1}
            style={styles.name}>
            {chat.person.name}
          </Typography>
          <Typography size={12} color={COLORS.mutedForeground} style={styles.time}>
            {chat.time}
          </Typography>
        </View>
        <Typography
          size={14}
          fFamily={isUnread ? 'interSemiBold600' : 'interRegular400'}
          color={isUnread ? COLORS.foreground : COLORS.mutedForeground}
          numberOfLines={1}
          mT={2}>
          {chat.last}
        </Typography>
      </View>
      {isUnread ? (
        <View style={styles.badge}>
          <Typography size={10} fFamily="interBold700" color={COLORS.primaryForeground}>
            {chat.unread}
          </Typography>
        </View>
      ) : null}
    </Pressable>
  );
};

export default ChatRow;

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Sizer.hSize(16),
    paddingVertical: Sizer.vSize(12),
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: COLORS.border,
    backgroundColor: COLORS.card,
  },
  avatar: {
    width: Sizer.hSize(48),
    height: Sizer.hSize(48),
    borderRadius: Sizer.hSize(24),
    marginRight: Sizer.hSize(12),
  },
  content: {
    flex: 1,
    minWidth: 0,
    paddingRight: Sizer.hSize(8),
  },
  topLine: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  name: {
    flex: 1,
    minWidth: 0,
  },
  time: {
    marginLeft: Sizer.hSize(8),
    flexShrink: 0,
  },
  badge: {
    minWidth: Sizer.hSize(20),
    height: Sizer.hSize(20),
    borderRadius: RADIUS.full,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: Sizer.hSize(5),
  },
});
