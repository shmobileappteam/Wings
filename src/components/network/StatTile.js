import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Typography } from '../../atomComponents';
import { COLORS, RADIUS } from '../../globalStyle/Theme';
import Sizer from '../../helpers/Sizer';

const StatTile = ({ Icon, label, value }) => {
  return (
    <View style={styles.tile}>
      <View style={styles.iconWrap}>
        {Icon ? (
          <Icon size={Sizer.hSize(18)} color={COLORS.primary} strokeWidth={2} />
        ) : null}
      </View>
      <View>
        <Typography size={16} fFamily="interSemiBold600" color={COLORS.foreground}>
          {value}
        </Typography>
        <Typography size={12} color={COLORS.mutedForeground}>
          {label}
        </Typography>
      </View>
    </View>
  );
};

export default StatTile;

const styles = StyleSheet.create({
  tile: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: Sizer.hSize(12),
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.background,
    borderRadius: RADIUS.lg,
    padding: Sizer.hSize(12),
  },
  iconWrap: {
    width: Sizer.hSize(36),
    height: Sizer.hSize(36),
    borderRadius: RADIUS.full,
    backgroundColor: COLORS.primaryMuted,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
