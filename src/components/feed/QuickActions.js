import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
//-----
import { Typography } from '../../atomComponents';
import { COLORS, RADIUS } from '../../globalStyle/Theme';
import {
  FEED_ICONS,
  FEED_ICON_SIZES,
  FEED_ICON_STROKE,
} from '../../constants/feedIcons';

const QUICK_ACTIONS = [
  { label: 'Photo', iconKey: 'photo', color: COLORS.actionSky },
  { label: 'Video', iconKey: 'video', color: COLORS.actionEmerald },
  { label: 'Event', iconKey: 'event', color: COLORS.actionOrange },
  { label: 'Article', iconKey: 'article', color: COLORS.primary },
];

const QuickActions = ({ onPressItem }) => {
  return (
    <View style={styles.container}>
      {QUICK_ACTIONS.map(item => {
        const Icon = FEED_ICONS.quickActions[item.iconKey];
        return (
          <Pressable
            key={item.label}
            style={({ pressed }) => [styles.item, pressed && styles.itemPressed]}
            onPress={() => onPressItem?.(item.label)}>
            <Icon
              size={FEED_ICON_SIZES.quickAction}
              color={item.color}
              strokeWidth={FEED_ICON_STROKE}
            />
            <Typography
              size={12}
              fFamily="interMedium500"
              color={COLORS.foreground}>
              {item.label}
            </Typography>
          </Pressable>
        );
      })}
    </View>
  );
};

export default QuickActions;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    paddingHorizontal: 8,
    paddingBottom: 12,
    paddingTop: 2,
  },
  item: {
    flex: 1,
    alignItems: 'center',
    gap: 4,
    paddingVertical: 8,
    borderRadius: RADIUS.md,
  },
  itemPressed: {
    backgroundColor: COLORS.muted,
  },
});
