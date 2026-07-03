import React from 'react';
import { View, Image, Pressable, StyleSheet } from 'react-native';
import { Typography } from '../../atomComponents';
import { COLORS, RADIUS } from '../../globalStyle/Theme';
import Sizer from '../../helpers/Sizer';

const GroupCard = ({ group, onPress }) => {
  return (
    <Pressable style={styles.card} onPress={onPress}>
      <Image source={group.cover} style={styles.cover} resizeMode="cover" />
      <View style={styles.body}>
        <Typography size={14} fFamily="interSemiBold600" numberOfLines={2}>
          {group.name}
        </Typography>
        <Typography size={12} color={COLORS.mutedForeground} mT={4}>
          {group.members.toLocaleString()} members
        </Typography>
        <Pressable style={styles.joinBtn}>
          <Typography size={12} fFamily="interSemiBold600" color={COLORS.primary}>
            + Join
          </Typography>
        </Pressable>
      </View>
    </Pressable>
  );
};

export default GroupCard;

const styles = StyleSheet.create({
  card: {
    width: Sizer.hSize(176),
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.lg,
    backgroundColor: COLORS.background,
    overflow: 'hidden',
    marginRight: Sizer.hSize(12),
  },
  cover: {
    width: '100%',
    height: Sizer.vSize(80),
  },
  body: {
    padding: Sizer.hSize(12),
  },
  joinBtn: {
    marginTop: Sizer.vSize(8),
    borderWidth: 1,
    borderColor: COLORS.primary,
    borderRadius: RADIUS.full,
    paddingVertical: Sizer.vSize(4),
    alignItems: 'center',
  },
});
