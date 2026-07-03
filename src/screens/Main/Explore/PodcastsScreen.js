import React from 'react';
import { View, ScrollView, Image, Pressable, StyleSheet } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { Play } from 'lucide-react-native';
//-----
import { SafeAreaWrapper, Typography } from '../../../atomComponents';
import ScreenHeader from '../../../components/common/ScreenHeader';
import { COLORS, RADIUS, GRADIENTS } from '../../../globalStyle/Theme';
import { podcasts } from '../../../constants/mockData';

const PodcastsScreen = ({ navigation }) => {
  const featured = podcasts[0];

  return (
    <SafeAreaWrapper isPadding={false} bgColor={COLORS.muted}>
      <ScreenHeader title="Podcasts" onBack={() => navigation.goBack()} />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scroll}>
        {/* Featured hero — gradient behind content (iOS-safe) */}
        <View style={styles.featured}>
          <LinearGradient
            colors={GRADIENTS.brand}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={StyleSheet.absoluteFillObject}
            pointerEvents="none"
          />
          <Typography
            size={10}
            fFamily="interBold700"
            color={COLORS.accentGold}
            style={styles.featuredLabel}>
            FEATURED
          </Typography>
          <Typography
            fFamily="sourceSerifBold700"
            size={20}
            color={COLORS.primaryForeground}
            style={styles.featuredTitle}>
            {featured.title}
          </Typography>
          <Typography
            size={14}
            color={COLORS.primaryForeground}
            style={styles.featuredEpisode}>
            {featured.episode}
          </Typography>
          <Pressable
            style={({ pressed }) => [
              styles.featuredPlay,
              pressed && styles.pressed,
            ]}>
            <Play
              size={14}
              color={COLORS.accentGoldForeground}
              fill={COLORS.accentGoldForeground}
            />
            <Typography
              size={14}
              fFamily="interBold700"
              color={COLORS.accentGoldForeground}>
              Play · {featured.duration}
            </Typography>
          </Pressable>
        </View>

        {/* Episode list */}
        <View style={styles.list}>
          {podcasts.map(pod => (
            <View key={pod.id} style={styles.row}>
              <Image source={pod.image} style={styles.thumb} resizeMode="cover" />
              <View style={styles.rowContent}>
                <Typography size={12} color={COLORS.mutedForeground} numberOfLines={1}>
                  {pod.title}
                </Typography>
                <Typography
                  size={14}
                  fFamily="interSemiBold600"
                  color={COLORS.foreground}
                  numberOfLines={2}
                  style={styles.episodeTitle}>
                  {pod.episode}
                </Typography>
                <Typography size={12} color={COLORS.mutedForeground} style={styles.meta}>
                  {pod.host.name} · {pod.duration}
                </Typography>
              </View>
              <Pressable
                style={({ pressed }) => [
                  styles.playCircle,
                  pressed && styles.pressed,
                ]}
                hitSlop={4}>
                <Play
                  size={14}
                  color={COLORS.primaryForeground}
                  fill={COLORS.primaryForeground}
                />
              </Pressable>
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaWrapper>
  );
};

export default PodcastsScreen;

const styles = StyleSheet.create({
  scroll: {
    padding: 12,
    paddingBottom: 24,
  },
  featured: {
    backgroundColor: COLORS.primary,
    borderRadius: RADIUS.xl,
    padding: 20,
    overflow: 'hidden',
  },
  featuredLabel: {
    letterSpacing: 2,
    textTransform: 'uppercase',
  },
  featuredTitle: {
    marginTop: 4,
  },
  featuredEpisode: {
    marginTop: 2,
    opacity: 0.9,
  },
  featuredPlay: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    gap: 8,
    backgroundColor: COLORS.accentGold,
    borderRadius: RADIUS.full,
    paddingHorizontal: 16,
    paddingVertical: 8,
    marginTop: 12,
  },
  list: {
    marginTop: 8,
    gap: 8,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.xl,
    borderWidth: StyleSheet.hairlineWidth * 2,
    borderColor: COLORS.border,
    padding: 12,
  },
  thumb: {
    width: 64,
    height: 64,
    borderRadius: RADIUS.lg,
    backgroundColor: COLORS.muted,
  },
  rowContent: {
    flex: 1,
    minWidth: 0,
  },
  episodeTitle: {
    marginTop: 2,
  },
  meta: {
    marginTop: 4,
  },
  playCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pressed: {
    opacity: 0.88,
  },
});
