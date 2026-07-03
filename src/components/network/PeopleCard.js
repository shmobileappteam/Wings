import React from 'react';
import { View, Image, Pressable, StyleSheet } from 'react-native';
import { Typography } from '../../atomComponents';
import { COLORS, RADIUS } from '../../globalStyle/Theme';
import Sizer from '../../helpers/Sizer';

const PeopleCard = ({ person }) => {
  return (
    <View style={styles.card}>
      <Image source={person.avatar} style={styles.avatar} />
      <Typography
        size={14}
        fFamily="interSemiBold600"
        textAlign="center"
        mT={8}
        numberOfLines={1}>
        {person.name}
      </Typography>
      <Typography
        size={12}
        color={COLORS.mutedForeground}
        textAlign="center"
        numberOfLines={2}
        style={styles.title}>
        {person.title}
      </Typography>
      <Pressable style={styles.connectBtn}>
        <Typography size={12} fFamily="interSemiBold600" color={COLORS.primary}>
          Connect
        </Typography>
      </Pressable>
    </View>
  );
};

export default PeopleCard;

const styles = StyleSheet.create({
  card: {
    width: '47%',
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.lg,
    backgroundColor: COLORS.background,
    padding: Sizer.hSize(12),
    alignItems: 'center',
  },
  avatar: {
    width: Sizer.hSize(64),
    height: Sizer.hSize(64),
    borderRadius: Sizer.hSize(32),
  },
  title: {
    minHeight: Sizer.vSize(32),
    marginTop: Sizer.vSize(4),
  },
  connectBtn: {
    marginTop: Sizer.vSize(8),
    width: '100%',
    borderWidth: 1,
    borderColor: COLORS.primary,
    borderRadius: RADIUS.full,
    paddingVertical: Sizer.vSize(4),
    alignItems: 'center',
  },
});
