import React from 'react';
import { View, Pressable, StyleSheet } from 'react-native';
import { Typography } from '../../atomComponents';
import { COLORS, RADIUS } from '../../globalStyle/Theme';
import Sizer from '../../helpers/Sizer';

const ExploreTile = ({ tile, onPress }) => {
  const bgColor = COLORS[tile.color] || COLORS.primary;

  return (
    <Pressable style={styles.tile} onPress={onPress}>
      <View style={[styles.iconWrap, { backgroundColor: bgColor }]}>
        <Typography size={22} color={COLORS.white100}>
          {tile.icon}
        </Typography>
      </View>
      <Typography size={12} fFamily="interSemiBold600" textAlign="center">
        {tile.label}
      </Typography>
    </Pressable>
  );
};

export default ExploreTile;

const styles = StyleSheet.create({
  tile: {
    width: '31%',
    alignItems: 'center',
    gap: Sizer.vSize(8),
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.xl,
    padding: Sizer.hSize(16),
    marginBottom: Sizer.vSize(12),
  },
  iconWrap: {
    width: Sizer.hSize(48),
    height: Sizer.hSize(48),
    borderRadius: RADIUS.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
