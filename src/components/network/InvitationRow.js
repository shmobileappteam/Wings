import React from 'react';
import { View, Image, Pressable, StyleSheet } from 'react-native';
import { Flex, Typography } from '../../atomComponents';
import { COLORS, RADIUS } from '../../globalStyle/Theme';
import Sizer from '../../helpers/Sizer';

const InvitationRow = ({ person }) => {
  return (
    <Flex direction="row" algItems="center" extraStyle={styles.row} gap={12}>
      <Image source={person.avatar} style={styles.avatar} />
      <View style={styles.info}>
        <Typography size={14} fFamily="interSemiBold600" numberOfLines={1}>
          {person.name}
        </Typography>
        <Typography size={12} color={COLORS.mutedForeground} numberOfLines={1}>
          {person.title}
        </Typography>
        <Typography size={12} color={COLORS.mutedForeground}>
          {person.mutual} mutual
        </Typography>
      </View>
      <Flex direction="row" gap={8}>
        <Pressable style={styles.outlineBtn}>
          <Typography size={12} fFamily="interSemiBold600" color={COLORS.foreground}>
            Ignore
          </Typography>
        </Pressable>
        <Pressable style={styles.primaryBtn}>
          <Typography size={12} fFamily="interSemiBold600" color={COLORS.primaryForeground}>
            Accept
          </Typography>
        </Pressable>
      </Flex>
    </Flex>
  );
};

export default InvitationRow;

const styles = StyleSheet.create({
  row: {
    marginBottom: Sizer.vSize(12),
  },
  avatar: {
    width: Sizer.hSize(48),
    height: Sizer.hSize(48),
    borderRadius: Sizer.hSize(24),
  },
  info: {
    flex: 1,
    minWidth: 0,
  },
  outlineBtn: {
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.muted,
    borderRadius: RADIUS.full,
    paddingHorizontal: Sizer.hSize(12),
    paddingVertical: Sizer.vSize(6),
  },
  primaryBtn: {
    backgroundColor: COLORS.primary,
    borderRadius: RADIUS.full,
    paddingHorizontal: Sizer.hSize(12),
    paddingVertical: Sizer.vSize(6),
  },
});
