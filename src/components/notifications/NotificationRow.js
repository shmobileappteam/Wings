import React from 'react';
import { View, Image, Pressable, StyleSheet } from 'react-native';
import { Typography } from '../../atomComponents';
import { COLORS } from '../../globalStyle/Theme';
import Sizer from '../../helpers/Sizer';

const NotificationRow = ({ item, onPress }) => {
  return (
    <Pressable style={styles.row} onPress={onPress}>
      <Image source={item.avatar} style={styles.avatar} />
      <View style={styles.content}>
        <Typography size={14} color={COLORS.foreground} LineHeight={20}>
          <Typography size={14} fFamily="interSemiBold600" color={COLORS.foreground}>
            {item.name}
          </Typography>
          {item.message ? ` ${item.message}` : ''}
        </Typography>
        <Typography size={12} color={COLORS.mutedForeground} mT={4}>
          {item.time}
        </Typography>
      </View>
      {item.unread !== false ? <View style={styles.dot} /> : null}
    </Pressable>
  );
};

export default NotificationRow;

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: Sizer.hSize(12),
    paddingHorizontal: Sizer.hSize(16),
    paddingVertical: Sizer.vSize(12),
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: COLORS.border,
    backgroundColor: COLORS.card,
  },
  avatar: {
    width: Sizer.hSize(44),
    height: Sizer.hSize(44),
    borderRadius: Sizer.hSize(22),
  },
  content: {
    flex: 1,
    paddingRight: Sizer.hSize(4),
  },
  dot: {
    width: Sizer.hSize(8),
    height: Sizer.hSize(8),
    borderRadius: Sizer.hSize(4),
    backgroundColor: COLORS.primary,
    marginTop: Sizer.vSize(6),
  },
});
