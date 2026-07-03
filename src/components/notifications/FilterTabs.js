import React from 'react';
import { View, ScrollView, Pressable, StyleSheet } from 'react-native';
import { Typography } from '../../atomComponents';
import { COLORS, RADIUS } from '../../globalStyle/Theme';
import Sizer from '../../helpers/Sizer';

const FilterTabs = ({ filters, activeIndex, onChange }) => {
  return (
    <View style={styles.wrapper}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.scroll}
        contentContainerStyle={styles.row}>
        {filters.map((label, index) => {
          const isActive = index === activeIndex;
          return (
            <Pressable
              key={label}
              onPress={() => onChange(index)}
              style={[styles.chip, isActive ? styles.chipActive : styles.chipInactive]}>
              <Typography
                size={12}
                fFamily="interSemiBold600"
                color={isActive ? COLORS.primaryForeground : COLORS.foreground}>
                {label}
              </Typography>
            </Pressable>
          );
        })}
      </ScrollView>
    </View>
  );
};

export default FilterTabs;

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
    borderRadius: RADIUS.full,
    paddingHorizontal: Sizer.hSize(12),
    paddingVertical: Sizer.vSize(6),
  },
  chipActive: {
    backgroundColor: COLORS.primary,
  },
  chipInactive: {
    backgroundColor: COLORS.muted,
  },
});
