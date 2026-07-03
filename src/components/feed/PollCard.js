import React from 'react';
import { View, Pressable, StyleSheet } from 'react-native';
//-----
import { Typography } from '../../atomComponents';
import { COLORS, RADIUS } from '../../globalStyle/Theme';

const PollCard = ({ poll, onPress }) => {
  const total = poll.options.reduce((sum, option) => sum + option.votes, 0);

  return (
    <Pressable
      style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}
      onPress={onPress}>
      <View style={styles.badgeRow}>
        <View style={styles.badge}>
          <Typography
            size={10}
            fFamily="interBold700"
            color={COLORS.accentGoldForeground}
            style={styles.badgeText}>
            POLL
          </Typography>
        </View>
        <Typography size={12} color={COLORS.mutedForeground}>
          {total.toLocaleString()} votes · 2 days left
        </Typography>
      </View>

      <Typography size={16} fFamily="interSemiBold600" color={COLORS.foreground}>
        {poll.question}
      </Typography>

      <View style={styles.options}>
        {poll.options.map(option => {
          const pct = Math.round((option.votes / total) * 100);
          return (
            <View key={option.label} style={styles.optionWrap}>
              <View style={[styles.optionFill, { width: `${pct}%` }]} />
              <View style={styles.optionRow}>
                <Typography
                  size={14}
                  fFamily="interMedium500"
                  color={COLORS.foreground}
                  numberOfLines={1}
                  style={styles.optionLabel}>
                  {option.label}
                </Typography>
                <Typography size={14} fFamily="interMedium500" color={COLORS.mutedForeground}>
                  {pct}%
                </Typography>
              </View>
            </View>
          );
        })}
      </View>
    </Pressable>
  );
};

export default PollCard;

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.card,
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 16,
  },
  cardPressed: {
    opacity: 0.97,
  },
  badgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 12,
  },
  badge: {
    backgroundColor: COLORS.accentGoldMuted,
    borderRadius: RADIUS.full,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  badgeText: {
    letterSpacing: 0.8,
    textTransform: 'uppercase',
  },
  options: {
    marginTop: 12,
    gap: 8,
  },
  optionWrap: {
    position: 'relative',
    overflow: 'hidden',
    borderWidth: StyleSheet.hairlineWidth * 2,
    borderColor: COLORS.border,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.card,
    minHeight: 42,
  },
  optionFill: {
    position: 'absolute',
    top: 0,
    left: 0,
    bottom: 0,
    backgroundColor: COLORS.primaryMuted,
  },
  optionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 12,
    paddingVertical: 11,
    gap: 8,
    minHeight: 42,
  },
  optionLabel: {
    flex: 1,
  },
});
