import React from 'react';
import { View, ScrollView, Image, Pressable, StyleSheet } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {
  ArrowLeft,
  ArrowRight,
  MoreHorizontal,
  Pencil,
  Crown,
} from 'lucide-react-native';
//-----
import { SafeAreaWrapper, Typography } from '../../../atomComponents';
import { COLORS, RADIUS } from '../../../globalStyle/Theme';
import {
  me,
  posts,
  profileAbout,
  experience,
  skills,
} from '../../../constants/mockData';
import { onboarding2 } from '../../../assets/images';

/** Premium banner — right-hand design screenshot */
const PREMIUM_FG = '#1A0D00';
const PREMIUM_GRADIENT = ['#E8C07A', '#FFC300'];

const ProfileScreen = ({ navigation }) => {
  return (
    <SafeAreaWrapper isPadding={false} bgColor={COLORS.muted}>
      {/* Top bar — back | centered name | more */}
      <View style={styles.topBar}>
        <Pressable
          onPress={() => navigation.goBack()}
          hitSlop={8}
          style={styles.topBarBtn}>
          <ArrowLeft size={20} color={COLORS.foreground} strokeWidth={1.8} />
        </Pressable>
        <Typography
          size={16}
          fFamily="interSemiBold600"
          color={COLORS.foreground}
          numberOfLines={1}
          style={styles.topBarTitle}>
          {me.name}
        </Typography>
        <Pressable hitSlop={8} style={styles.topBarBtn}>
          <MoreHorizontal size={20} color={COLORS.foreground} strokeWidth={1.8} />
        </Pressable>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scroll}>
        {/* Cover + identity */}
        <View style={styles.heroCard}>
          <View style={styles.coverWrap}>
            <Image source={onboarding2} style={styles.cover} resizeMode="cover" />
            <Pressable style={styles.editCoverBtn} hitSlop={6}>
              <Pencil size={14} color={COLORS.foreground} strokeWidth={2} />
            </Pressable>
          </View>

          <View style={styles.identity}>
            <Image source={me.avatar} style={styles.avatar} />

            <Typography
              fFamily="sourceSerifBold700"
              size={20}
              color={COLORS.foreground}
              style={styles.name}>
              {me.name}
            </Typography>
            <Typography size={14} color={COLORS.foreground}>
              {me.title}
            </Typography>
            <Typography size={12} color={COLORS.mutedForeground} style={styles.metaLine}>
              {me.location} ·{' '}
              <Typography size={12} fFamily="interSemiBold600" color={COLORS.primary}>
                Contact info
              </Typography>
            </Typography>
            <Typography size={12} color={COLORS.mutedForeground} style={styles.statsLine}>
              {me.connections}+ connections · {me.followers.toLocaleString()} followers
            </Typography>

            <View style={styles.actions}>
              <Pressable
                style={({ pressed }) => [
                  styles.primaryBtn,
                  pressed && styles.pressed,
                ]}>
                <Typography
                  size={13}
                  fFamily="interSemiBold600"
                  color={COLORS.primaryForeground}>
                  Open to
                </Typography>
              </Pressable>
              <Pressable
                style={({ pressed }) => [
                  styles.outlineBtn,
                  pressed && styles.pressed,
                ]}>
                <Typography size={13} fFamily="interSemiBold600" color={COLORS.primary}>
                  Add section
                </Typography>
              </Pressable>
              <Pressable
                style={({ pressed }) => [
                  styles.moreBtn,
                  pressed && styles.pressed,
                ]}>
                <Typography
                  size={13}
                  fFamily="interSemiBold600"
                  color={COLORS.foreground}>
                  More
                </Typography>
              </Pressable>
            </View>
          </View>
        </View>

        {/* Premium banner — gradient behind content (iOS-safe) */}
        <Pressable
          style={({ pressed }) => [
            styles.premiumBanner,
            pressed && styles.pressed,
          ]}
          onPress={() => navigation.navigate('SubscriptionScreen')}>
          <View style={styles.premiumClip}>
            <LinearGradient
              colors={PREMIUM_GRADIENT}
              start={{ x: 0, y: 0.5 }}
              end={{ x: 1, y: 0.5 }}
              style={StyleSheet.absoluteFillObject}
              pointerEvents="none"
            />
            <View style={styles.premiumContent}>
              <Crown size={22} color={PREMIUM_FG} strokeWidth={1.8} />
              <View style={styles.premiumText}>
                <Typography size={14} fFamily="interBold700" color={PREMIUM_FG}>
                  Wings Premium
                </Typography>
                <Typography size={12} color={PREMIUM_FG} style={styles.premiumSub}>
                  Unlock mentor matching, premium events & more
                </Typography>
              </View>
              <ArrowRight size={18} color={PREMIUM_FG} strokeWidth={1.8} />
            </View>
          </View>
        </Pressable>

        {/* About */}
        <View style={styles.section}>
          <Typography size={16} fFamily="interSemiBold600" color={COLORS.foreground}>
            About
          </Typography>
          <Typography
            size={14}
            color={COLORS.mutedForeground}
            LineHeight={21}
            style={styles.sectionBody}>
            {profileAbout}
          </Typography>
        </View>

        {/* Activity */}
        <View style={styles.section}>
          <Typography size={16} fFamily="interSemiBold600" color={COLORS.foreground}>
            Activity{' '}
            <Typography size={14} color={COLORS.mutedForeground}>
              · {me.followers.toLocaleString()} followers
            </Typography>
          </Typography>
          <View style={styles.activityList}>
            {posts.slice(0, 2).map(post => (
              <Pressable
                key={post.id}
                style={({ pressed }) => [
                  styles.activityCard,
                  pressed && styles.pressed,
                ]}
                onPress={() =>
                  navigation.navigate('PostDetailScreen', { postId: post.id })
                }>
                <Typography size={12} color={COLORS.mutedForeground}>
                  Jessica reposted this
                </Typography>
                <Typography
                  size={14}
                  fFamily="interSemiBold600"
                  color={COLORS.foreground}
                  numberOfLines={3}
                  style={styles.activityText}>
                  {post.text}
                </Typography>
              </Pressable>
            ))}
          </View>
        </View>

        {/* Experience */}
        <View style={styles.section}>
          <Typography size={16} fFamily="interSemiBold600" color={COLORS.foreground}>
            Experience
          </Typography>
          <View style={styles.expList}>
            {experience.map(item => (
              <View key={item.role} style={styles.expItem}>
                <Typography
                  size={14}
                  fFamily="interSemiBold600"
                  color={COLORS.foreground}>
                  {item.role}
                </Typography>
                <Typography size={14} color={COLORS.mutedForeground}>
                  {item.company}
                </Typography>
              </View>
            ))}
          </View>
        </View>

        {/* Skills */}
        <View style={[styles.section, styles.lastSection]}>
          <Typography size={16} fFamily="interSemiBold600" color={COLORS.foreground}>
            Skills
          </Typography>
          <View style={styles.skillsWrap}>
            {skills.map(skill => (
              <View key={skill} style={styles.skillChip}>
                <Typography size={12} fFamily="interMedium500" color={COLORS.foreground}>
                  {skill}
                </Typography>
              </View>
            ))}
          </View>
        </View>
      </ScrollView>
    </SafeAreaWrapper>
  );
};

export default ProfileScreen;

const styles = StyleSheet.create({
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 8,
    backgroundColor: COLORS.card,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: COLORS.border,
  },
  topBarBtn: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: RADIUS.md,
  },
  topBarTitle: {
    flex: 1,
    textAlign: 'center',
  },
  scroll: {
    paddingBottom: 16,
  },
  heroCard: {
    backgroundColor: COLORS.card,
  },
  coverWrap: {
    height: 128,
    backgroundColor: COLORS.secondary,
  },
  cover: {
    width: '100%',
    height: '100%',
  },
  editCoverBtn: {
    position: 'absolute',
    top: 12,
    right: 12,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(255,255,255,0.85)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  identity: {
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
  avatar: {
    width: 96,
    height: 96,
    borderRadius: 48,
    borderWidth: 4,
    borderColor: COLORS.card,
    marginTop: -48,
  },
  name: {
    marginTop: 8,
  },
  metaLine: {
    marginTop: 2,
  },
  statsLine: {
    marginTop: 4,
  },
  actions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 12,
  },
  primaryBtn: {
    backgroundColor: COLORS.primary,
    borderRadius: RADIUS.full,
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  outlineBtn: {
    borderWidth: 1.5,
    borderColor: COLORS.primary,
    borderRadius: RADIUS.full,
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  moreBtn: {
    borderWidth: 1.5,
    borderColor: COLORS.border,
    borderRadius: RADIUS.full,
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  pressed: {
    opacity: 0.85,
  },
  premiumBanner: {
    marginHorizontal: 12,
    marginTop: 8,
  },
  premiumClip: {
    borderRadius: 20,
    overflow: 'hidden',
    backgroundColor: '#E8C07A',
  },
  premiumContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  premiumText: {
    flex: 1,
    minWidth: 0,
  },
  premiumSub: {
    marginTop: 2,
  },
  section: {
    backgroundColor: COLORS.card,
    marginTop: 8,
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  lastSection: {
    marginBottom: 8,
  },
  sectionBody: {
    marginTop: 8,
  },
  activityList: {
    marginTop: 12,
    gap: 12,
  },
  activityCard: {
    borderWidth: StyleSheet.hairlineWidth * 2,
    borderColor: COLORS.border,
    borderRadius: RADIUS.lg,
    padding: 12,
  },
  activityText: {
    marginTop: 4,
  },
  expList: {
    marginTop: 12,
    gap: 12,
  },
  expItem: {
    gap: 2,
  },
  skillsWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 12,
  },
  skillChip: {
    backgroundColor: COLORS.secondary,
    borderRadius: RADIUS.full,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
});
