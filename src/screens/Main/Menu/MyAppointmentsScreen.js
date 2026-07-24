import React from 'react';
import { View, ScrollView, Image, Pressable, StyleSheet } from 'react-native';
import { Calendar, CalendarClock, ChevronRight, Clock, MapPin } from 'lucide-react-native';
//-----
import { SafeAreaWrapper, Typography } from '../../../atomComponents';
import ScreenHeader from '../../../components/common/ScreenHeader';
import { COLORS, RADIUS } from '../../../globalStyle/Theme';
import Sizer from '../../../helpers/Sizer';
import { myAppointments } from '../../../constants/mockData';

const MyAppointmentsScreen = ({ navigation }) => {
  return (
    <SafeAreaWrapper isPadding={false} bgColor={COLORS.muted}>
      <ScreenHeader title="My Appointments" onBack={() => navigation.goBack()} />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {myAppointments.length === 0 ? (
          <View style={styles.empty}>
            <CalendarClock size={Sizer.hSize(32)} color={COLORS.mutedForeground} strokeWidth={1.8} />
            <Typography fFamily="sourceSerifBold700" size={18} mT={12}>
              No upcoming appointments
            </Typography>
            <Typography size={14} color={COLORS.mutedForeground} mT={8} textAlign="center">
              Book an appointment from Events to see it here.
            </Typography>
            <Pressable
              style={styles.emptyBtn}
              onPress={() => navigation.navigate('EventsScreen')}>
              <Typography size={14} fFamily="interSemiBold600" color={COLORS.primaryForeground}>
                Browse events
              </Typography>
            </Pressable>
          </View>
        ) : (
          <>
            <Typography size={13} color={COLORS.mutedForeground} mB={12}>
              {myAppointments.length} upcoming
            </Typography>
            {myAppointments.map(appointment => (
              <Pressable
                key={appointment.id}
                style={styles.card}
                onPress={() =>
                  navigation.navigate('EventDetailScreen', { eventId: appointment.eventId })
                }>
                <Image source={appointment.image} style={styles.image} resizeMode="cover" />
                <View style={styles.cardBody}>
                  <View style={styles.cardTop}>
                    <View style={styles.typeBadge}>
                      <Typography size={10} fFamily="interBold700" color={COLORS.primary}>
                        {appointment.type.toUpperCase()}
                      </Typography>
                    </View>
                    <View style={styles.statusBadge}>
                      <Typography size={10} fFamily="interSemiBold600" color={COLORS.success}>
                        {appointment.status}
                      </Typography>
                    </View>
                  </View>
                  <Typography fFamily="sourceSerifBold700" size={16} mT={8} numberOfLines={2}>
                    {appointment.title}
                  </Typography>
                  <View style={styles.metaRow}>
                    <Calendar size={12} color={COLORS.mutedForeground} strokeWidth={2} />
                    <Typography size={12} color={COLORS.mutedForeground} mL={6}>
                      {appointment.date}
                    </Typography>
                  </View>
                  <View style={styles.metaRow}>
                    <Clock size={12} color={COLORS.mutedForeground} strokeWidth={2} />
                    <Typography size={12} color={COLORS.mutedForeground} mL={6}>
                      {appointment.time}
                    </Typography>
                  </View>
                  <View style={styles.metaRow}>
                    <MapPin size={12} color={COLORS.mutedForeground} strokeWidth={2} />
                    <Typography size={12} color={COLORS.mutedForeground} mL={6}>
                      {appointment.city}
                    </Typography>
                  </View>
                  <View style={styles.cardFooter}>
                    <Typography size={12} fFamily="interSemiBold600" color={COLORS.primary}>
                      View event
                    </Typography>
                    <ChevronRight
                      size={Sizer.hSize(14)}
                      color={COLORS.primary}
                      strokeWidth={2}
                    />
                  </View>
                </View>
              </Pressable>
            ))}
          </>
        )}
      </ScrollView>
    </SafeAreaWrapper>
  );
};

export default MyAppointmentsScreen;

const styles = StyleSheet.create({
  content: {
    padding: Sizer.hSize(12),
    paddingBottom: Sizer.vSize(24),
  },
  empty: {
    alignItems: 'center',
    paddingHorizontal: Sizer.hSize(32),
    paddingTop: Sizer.vSize(64),
  },
  emptyBtn: {
    marginTop: Sizer.vSize(20),
    backgroundColor: COLORS.primary,
    borderRadius: RADIUS.full,
    paddingHorizontal: Sizer.hSize(20),
    paddingVertical: Sizer.vSize(10),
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
    height: Sizer.vSize(120),
  },
  cardBody: {
    padding: Sizer.hSize(14),
  },
  cardTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  typeBadge: {
    backgroundColor: COLORS.primaryMuted,
    borderRadius: RADIUS.full,
    paddingHorizontal: Sizer.hSize(8),
    paddingVertical: Sizer.vSize(4),
  },
  statusBadge: {
    backgroundColor: 'rgba(61, 158, 106, 0.12)',
    borderRadius: RADIUS.full,
    paddingHorizontal: Sizer.hSize(8),
    paddingVertical: Sizer.vSize(4),
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: Sizer.vSize(8),
  },
  cardFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: Sizer.vSize(12),
    gap: Sizer.hSize(2),
  },
});
