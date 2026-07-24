import React, { useState } from 'react';
import { View, ScrollView, Image, Pressable, StyleSheet } from 'react-native';
import { Calendar, MapPin, Users } from 'lucide-react-native';
//-----
import { SafeAreaWrapper, Typography } from '../../../atomComponents';
import ScreenHeader from '../../../components/common/ScreenHeader';
import FilterChips from '../../../components/common/FilterChips';
import { COLORS, RADIUS } from '../../../globalStyle/Theme';
import Sizer from '../../../helpers/Sizer';
import { events, eventFilters } from '../../../constants/mockData';

const EventsScreen = ({ navigation }) => {
  const [activeFilter, setActiveFilter] = useState(eventFilters[0]);

  return (
    <SafeAreaWrapper isPadding={false} bgColor={COLORS.muted}>
      <ScreenHeader title="Events" onBack={() => navigation.goBack()} />
      <FilterChips filters={eventFilters} active={activeFilter} onChange={setActiveFilter} />
      <ScrollView contentContainerStyle={styles.list} showsVerticalScrollIndicator={false}>
        {events.map(event => (
          <View key={event.id} style={styles.card}>
            <Pressable
              onPress={() => navigation.navigate('EventDetailScreen', { eventId: event.id })}>
              <Image source={event.image} style={styles.image} resizeMode="cover" />
              <View style={styles.content}>
                <View style={styles.typeBadge}>
                  <Typography size={10} fFamily="interBold700" color={COLORS.primary}>
                    {event.type.toUpperCase()}
                  </Typography>
                </View>
                <Typography fFamily="sourceSerifBold700" size={18} mT={8}>
                  {event.title}
                </Typography>
                <View style={styles.metaRow}>
                  <Calendar size={12} color={COLORS.mutedForeground} strokeWidth={2} />
                  <Typography size={12} color={COLORS.mutedForeground} mL={6}>
                    {event.date}, 2026 · 6:00 PM EST
                  </Typography>
                </View>
                <View style={styles.metaRow}>
                  <MapPin size={12} color={COLORS.mutedForeground} strokeWidth={2} />
                  <Typography size={12} color={COLORS.mutedForeground} mL={6}>
                    {event.city}
                  </Typography>
                </View>
                <View style={styles.metaRow}>
                  <Users size={12} color={COLORS.mutedForeground} strokeWidth={2} />
                  <Typography size={12} color={COLORS.mutedForeground} mL={6}>
                    {event.attendees} attending
                  </Typography>
                </View>
              </View>
            </Pressable>
            <View style={styles.bookWrap}>
              <Pressable
                style={styles.bookBtn}
                onPress={() =>
                  navigation.navigate('ScheduleScreen', { eventId: event.id })
                }>
                <Typography size={14} fFamily="interSemiBold600" color={COLORS.primaryForeground}>
                  Book Appointment
                </Typography>
              </Pressable>
            </View>
          </View>
        ))}
      </ScrollView>
    </SafeAreaWrapper>
  );
};

export default EventsScreen;

const styles = StyleSheet.create({
  list: {
    padding: Sizer.hSize(12),
    paddingBottom: Sizer.vSize(24),
  },
  card: {
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.xl,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: COLORS.border,
    marginBottom: Sizer.vSize(12),
  },
  image: {
    width: '100%',
    height: Sizer.vSize(144),
  },
  content: {
    paddingHorizontal: Sizer.hSize(16),
    paddingTop: Sizer.hSize(16),
  },
  typeBadge: {
    alignSelf: 'flex-start',
    backgroundColor: COLORS.primaryMuted,
    borderRadius: RADIUS.full,
    paddingHorizontal: Sizer.hSize(8),
    paddingVertical: Sizer.vSize(4),
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: Sizer.vSize(8),
  },
  bookWrap: {
    paddingHorizontal: Sizer.hSize(16),
    paddingBottom: Sizer.hSize(16),
    paddingTop: Sizer.vSize(12),
  },
  bookBtn: {
    backgroundColor: COLORS.primary,
    borderRadius: RADIUS.full,
    paddingVertical: Sizer.vSize(10),
    alignItems: 'center',
  },
});
