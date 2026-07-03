import React from 'react';
import { View, ScrollView, Image, Pressable, StyleSheet } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
//-----
import { SafeAreaWrapper, Typography, Flex } from '../../../atomComponents';
import ScreenHeader from '../../../components/common/ScreenHeader';
import { COLORS, RADIUS } from '../../../globalStyle/Theme';
import Sizer from '../../../helpers/Sizer';
import { mentoringSessions, people } from '../../../constants/mockData';

const MentoringScreen = ({ navigation }) => {
  return (
    <SafeAreaWrapper isPadding={false} bgColor={COLORS.muted}>
      <ScreenHeader title="Mentoring" onBack={() => navigation.goBack()} />
      <ScrollView showsVerticalScrollIndicator={false}>
        <LinearGradient
          colors={[COLORS.primary, COLORS.primary1]}
          style={styles.hero}>
          <Typography size={28}>🎓</Typography>
          <Typography fFamily="sourceSerifBold700" size={20} color={COLORS.primaryForeground} mT={8}>
            Find your mentor
          </Typography>
          <Typography size={14} color={COLORS.primaryForeground} mT={4} style={styles.heroSub}>
            Connect with 500+ women leaders in insurance
          </Typography>
          <Pressable
            style={styles.scheduleBtn}
            onPress={() => navigation.navigate('ScheduleScreen')}>
            <Typography size={14} fFamily="interSemiBold600" color={COLORS.primary}>
              Schedule a session
            </Typography>
          </Pressable>
        </LinearGradient>

        <View style={styles.section}>
          <Typography fFamily="interSemiBold600" size={16} mB={12}>
            Upcoming sessions
          </Typography>
          {mentoringSessions.map((session, index) => (
            <View key={index} style={styles.sessionCard}>
              <Flex direction="row" algItems="center" gap={12}>
                <Image source={session.mentor.avatar} style={styles.avatar} />
                <View style={styles.sessionInfo}>
                  <Typography fFamily="interSemiBold600" size={14}>
                    {session.mentor.name}
                  </Typography>
                  <Typography size={12} color={COLORS.mutedForeground}>
                    {session.topic}
                  </Typography>
                  <Typography size={12} color={COLORS.primary} mT={4}>
                    {session.day} · {session.time}
                  </Typography>
                </View>
              </Flex>
            </View>
          ))}
        </View>

        <View style={styles.section}>
          <Typography fFamily="interSemiBold600" size={16} mB={12}>
            Recommended mentors
          </Typography>
          {people.map(person => (
            <Flex key={person.id} direction="row" algItems="center" gap={12} extraStyle={styles.mentorRow}>
              <Image source={person.avatar} style={styles.avatar} />
              <View style={styles.sessionInfo}>
                <Typography fFamily="interSemiBold600" size={14}>
                  {person.name}
                </Typography>
                <Typography size={12} color={COLORS.mutedForeground} numberOfLines={1}>
                  {person.title}
                </Typography>
              </View>
              <Pressable style={styles.connectBtn}>
                <Typography size={12} fFamily="interSemiBold600" color={COLORS.primaryForeground}>
                  Connect
                </Typography>
              </Pressable>
            </Flex>
          ))}
        </View>
      </ScrollView>
    </SafeAreaWrapper>
  );
};

export default MentoringScreen;

const styles = StyleSheet.create({
  hero: {
    padding: Sizer.hSize(24),
    alignItems: 'center',
  },
  heroSub: {
    opacity: 0.9,
    textAlign: 'center',
  },
  scheduleBtn: {
    marginTop: Sizer.vSize(16),
    backgroundColor: COLORS.white100,
    borderRadius: RADIUS.full,
    paddingHorizontal: Sizer.hSize(20),
    paddingVertical: Sizer.vSize(10),
  },
  section: {
    backgroundColor: COLORS.card,
    marginTop: Sizer.vSize(8),
    padding: Sizer.hSize(16),
    marginBottom: Sizer.vSize(16),
  },
  sessionCard: {
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.lg,
    padding: Sizer.hSize(12),
    marginBottom: Sizer.vSize(8),
  },
  avatar: {
    width: Sizer.hSize(48),
    height: Sizer.hSize(48),
    borderRadius: Sizer.hSize(24),
  },
  sessionInfo: {
    flex: 1,
  },
  mentorRow: {
    paddingVertical: Sizer.vSize(10),
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: COLORS.border,
  },
  connectBtn: {
    backgroundColor: COLORS.primary,
    borderRadius: RADIUS.full,
    paddingHorizontal: Sizer.hSize(12),
    paddingVertical: Sizer.vSize(6),
  },
});
