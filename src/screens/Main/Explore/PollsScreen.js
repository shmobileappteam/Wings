import React from 'react';
import { View, ScrollView, Pressable, StyleSheet } from 'react-native';
import { Plus } from 'lucide-react-native';
//-----
import { SafeAreaWrapper, Typography } from '../../../atomComponents';
import ScreenHeader from '../../../components/common/ScreenHeader';
import { COLORS, RADIUS } from '../../../globalStyle/Theme';
import { polls } from '../../../constants/mockData';

const pollList = [polls[0], polls[0], polls[0]];

const PollsScreen = ({ navigation }) => {
  return (
    <SafeAreaWrapper isPadding={false} bgColor={COLORS.muted}>
      <ScreenHeader
        title="Polls"
        onBack={() => navigation.goBack()}
        right={
          <Pressable
            style={({ pressed }) => [styles.addBtn, pressed && styles.pressed]}
            hitSlop={4}>
            <Plus size={16} color={COLORS.primaryForeground} strokeWidth={2.5} />
          </Pressable>
        }
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scroll}>
        {pollList.map((poll, index) => {
          const total = poll.options.reduce((sum, option) => sum + option.votes, 0);
          return (
            <View key={`${poll.id}-${index}`} style={styles.card}>
              <Typography
                size={16}
                fFamily="interSemiBold600"
                color={COLORS.foreground}>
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
                          color={COLORS.foreground}
                          numberOfLines={1}
                          style={styles.optionLabel}>
                          {option.label}
                        </Typography>
                        <Typography
                          size={14}
                          fFamily="interMedium500"
                          color={COLORS.mutedForeground}>
                          {pct}%
                        </Typography>
                      </View>
                    </View>
                  );
                })}
              </View>

              <Typography size={12} color={COLORS.mutedForeground} style={styles.meta}>
                {total.toLocaleString()} votes · 2 days left
              </Typography>
            </View>
          );
        })}
      </ScrollView>
    </SafeAreaWrapper>
  );
};

export default PollsScreen;

const styles = StyleSheet.create({
  addBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pressed: {
    opacity: 0.88,
  },
  scroll: {
    padding: 12,
    paddingBottom: 24,
    gap: 12,
  },
  card: {
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.xl,
    padding: 16,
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
    paddingVertical: 10,
    gap: 8,
  },
  optionLabel: {
    flex: 1,
  },
  meta: {
    marginTop: 8,
  },
});
