import React from 'react';
import { View, ScrollView, Pressable, StyleSheet } from 'react-native';
import { Typography } from '../../atomComponents';
import { COLORS, RADIUS } from '../../globalStyle/Theme';
import Sizer from '../../helpers/Sizer';

const FilterChips = ({ filters, active, onChange }) => {
  return (
    <View style={styles.wrapper}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.scroll}
        contentContainerStyle={styles.row}>
        {filters.map(filter => {
          const isActive = filter === active;
          return (
            <Pressable
              key={filter}
              style={[styles.chip, isActive && styles.chipActive]}
              onPress={() => onChange(filter)}>
              <Typography
                size={12}
                fFamily="interSemiBold600"
                color={isActive ? COLORS.primaryForeground : COLORS.foreground}>
                {filter}
              </Typography>
            </Pressable>
          );
        })}
      </ScrollView>
    </View>
  );
};

export default FilterChips;

const styles = StyleSheet.create({
  wrapper: {
    backgroundColor: COLORS.card,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: COLORS.border,
  },
  scroll: {
    flexGrow: 0,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Sizer.hSize(8),
    paddingHorizontal: Sizer.hSize(16),
    paddingVertical: Sizer.vSize(8),
  },
  chip: {
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.full,
    paddingHorizontal: Sizer.hSize(12),
    paddingVertical: Sizer.vSize(6),
    backgroundColor: COLORS.muted,
  },
  chipActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
});
