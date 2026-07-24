import React from 'react';
import { View, ScrollView, Image, Pressable, StyleSheet } from 'react-native';
//-----
import { SafeAreaWrapper, Typography } from '../../../atomComponents';
import ScreenHeader from '../../../components/common/ScreenHeader';
import { COLORS, RADIUS } from '../../../globalStyle/Theme';
import Sizer from '../../../helpers/Sizer';
import { events } from '../../../constants/mockData';

const EventDetailScreen = ({ route, navigation }) => {
  const eventId = route.params?.eventId;
  const event = events.find(e => e.id === eventId) ?? events[0];

  return (
    <SafeAreaWrapper isPadding={false} bgColor={COLORS.muted}>
      <ScreenHeader title="Event" onBack={() => navigation.goBack()} />
      <ScrollView showsVerticalScrollIndicator={false}>
        <Image source={event.image} style={styles.hero} resizeMode="cover" />
        <View style={styles.content}>
          <View style={styles.typeBadge}>
            <Typography size={10} fFamily="interBold700" color={COLORS.primary}>
              {event.type.toUpperCase()}
            </Typography>
          </View>
          <Typography fFamily="sourceSerifBold700" size={22} mT={12}>
            {event.title}
          </Typography>
          <Typography size={14} color={COLORS.mutedForeground} mT={12}>
            📅 {event.date}, 2026 · 6:00 PM – 8:30 PM EST
          </Typography>
          <Typography size={14} color={COLORS.mutedForeground} mT={8}>
            📍 {event.city}
          </Typography>
          <Typography size={14} color={COLORS.mutedForeground} mT={8}>
            👥 {event.attendees} attending
          </Typography>

          <Typography fFamily="interSemiBold600" size={16} mT={24}>
            About this event
          </Typography>
          <Typography size={14} color={COLORS.mutedForeground} mT={8} LineHeight={22}>
            Join women leaders across insurance for an evening of networking, keynote sessions,
            and mentorship matching. Light refreshments provided.
          </Typography>

          <Pressable
            style={styles.bookBtn}
            onPress={() =>
              navigation.navigate('ScheduleScreen', { eventId: event.id })
            }>
            <Typography size={16} fFamily="interSemiBold600" color={COLORS.primaryForeground}>
              Book Appointment
            </Typography>
          </Pressable>
          <Pressable style={styles.shareBtn}>
            <Typography size={14} fFamily="interSemiBold600" color={COLORS.primary}>
              Share event
            </Typography>
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaWrapper>
  );
};

export default EventDetailScreen;

const styles = StyleSheet.create({
  hero: {
    width: '100%',
    height: Sizer.vSize(200),
  },
  content: {
    backgroundColor: COLORS.card,
    padding: Sizer.hSize(16),
    paddingBottom: Sizer.vSize(32),
  },
  typeBadge: {
    alignSelf: 'flex-start',
    backgroundColor: COLORS.primaryMuted,
    borderRadius: RADIUS.full,
    paddingHorizontal: Sizer.hSize(8),
    paddingVertical: Sizer.vSize(4),
  },
  bookBtn: {
    marginTop: Sizer.vSize(24),
    backgroundColor: COLORS.primary,
    borderRadius: RADIUS.full,
    paddingVertical: Sizer.vSize(14),
    alignItems: 'center',
  },
  shareBtn: {
    marginTop: Sizer.vSize(12),
    borderWidth: 1,
    borderColor: COLORS.primary,
    borderRadius: RADIUS.full,
    paddingVertical: Sizer.vSize(12),
    alignItems: 'center',
  },
});
