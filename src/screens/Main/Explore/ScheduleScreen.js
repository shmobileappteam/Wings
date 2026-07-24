import React, { useMemo, useState } from 'react';
import { View, ScrollView, Pressable, StyleSheet, Image } from 'react-native';
import { Calendar, CheckCircle2, Clock, MapPin } from 'lucide-react-native';
//-----
import { SafeAreaWrapper, Typography } from '../../../atomComponents';
import ScreenHeader from '../../../components/common/ScreenHeader';
import { COLORS, RADIUS } from '../../../globalStyle/Theme';
import Sizer from '../../../helpers/Sizer';
import { events, scheduleDays, scheduleSlots } from '../../../constants/mockData';

const STEPS = {
  SELECT: 'select',
  REVIEW: 'review',
  CONFIRMED: 'confirmed',
};

const ScheduleScreen = ({ navigation, route }) => {
  const eventId = route.params?.eventId;
  const event = useMemo(
    () => (eventId ? events.find(e => e.id === eventId) : null),
    [eventId],
  );
  const isAppointment = Boolean(event);

  const [step, setStep] = useState(STEPS.SELECT);
  const [selectedDay, setSelectedDay] = useState(scheduleDays[2]);
  const [selectedSlot, setSelectedSlot] = useState(null);

  const headerTitle = isAppointment ? 'Book Appointment' : 'Schedule session';
  const bookedLabel = `Mar ${selectedDay}, 2026 · ${selectedSlot}`;

  const handleConfirm = () => {
    if (step === STEPS.SELECT) {
      setStep(STEPS.REVIEW);
      return;
    }
    if (step === STEPS.REVIEW) {
      setStep(STEPS.CONFIRMED);
    }
  };

  const handleDone = () => {
    navigation.goBack();
  };

  if (step === STEPS.CONFIRMED) {
    return (
      <SafeAreaWrapper isPadding={false} bgColor={COLORS.muted}>
        <ScreenHeader title={headerTitle} onBack={handleDone} />
        <View style={styles.confirmedWrap}>
          <View style={styles.successIcon}>
            <CheckCircle2 size={Sizer.hSize(48)} color={COLORS.success} strokeWidth={1.8} />
          </View>
          <Typography fFamily="sourceSerifBold700" size={22} textAlign="center" mT={16}>
            {isAppointment ? 'Appointment booked' : 'Session booked'}
          </Typography>
          <Typography
            size={14}
            color={COLORS.mutedForeground}
            textAlign="center"
            mT={8}
            LineHeight={20}>
            {isAppointment
              ? "You're confirmed. We'll send a reminder before your appointment."
              : "You're confirmed. We'll send a reminder before your session."}
          </Typography>

          <View style={styles.summaryCard}>
            {isAppointment ? (
              <>
                <Typography fFamily="interSemiBold600" size={16}>
                  {event.title}
                </Typography>
                <View style={styles.metaRow}>
                  <MapPin size={14} color={COLORS.mutedForeground} strokeWidth={2} />
                  <Typography size={13} color={COLORS.mutedForeground} mL={6}>
                    {event.city}
                  </Typography>
                </View>
              </>
            ) : (
              <Typography fFamily="interSemiBold600" size={16}>
                Mentoring session
              </Typography>
            )}
            <View style={styles.metaRow}>
              <Calendar size={14} color={COLORS.primary} strokeWidth={2} />
              <Typography size={13} color={COLORS.primary} mL={6} fFamily="interSemiBold600">
                {bookedLabel}
              </Typography>
            </View>
          </View>

          <Pressable style={styles.confirmBtn} onPress={handleDone}>
            <Typography size={16} fFamily="interSemiBold600" color={COLORS.primaryForeground}>
              Done
            </Typography>
          </Pressable>
        </View>
      </SafeAreaWrapper>
    );
  }

  return (
    <SafeAreaWrapper isPadding={false} bgColor={COLORS.muted}>
      <ScreenHeader
        title={headerTitle}
        onBack={() => {
          if (step === STEPS.REVIEW) {
            setStep(STEPS.SELECT);
            return;
          }
          navigation.goBack();
        }}
      />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {isAppointment ? (
          <View style={styles.eventCard}>
            <Image source={event.image} style={styles.eventImage} resizeMode="cover" />
            <View style={styles.eventInfo}>
              <View style={styles.typeBadge}>
                <Typography size={10} fFamily="interBold700" color={COLORS.primary}>
                  {event.type.toUpperCase()}
                </Typography>
              </View>
              <Typography fFamily="sourceSerifBold700" size={18} mT={8}>
                {event.title}
              </Typography>
              <View style={styles.metaRow}>
                <MapPin size={12} color={COLORS.mutedForeground} strokeWidth={2} />
                <Typography size={12} color={COLORS.mutedForeground} mL={6}>
                  {event.city}
                </Typography>
              </View>
            </View>
          </View>
        ) : null}

        {step === STEPS.SELECT ? (
          <>
            <Typography fFamily="interSemiBold600" size={16} mB={12}>
              Select a date
            </Typography>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.dayRow}>
              {scheduleDays.map(day => (
                <Pressable
                  key={day}
                  style={[styles.dayChip, selectedDay === day && styles.dayChipActive]}
                  onPress={() => setSelectedDay(day)}>
                  <Typography
                    size={12}
                    fFamily="interSemiBold600"
                    color={selectedDay === day ? COLORS.primaryForeground : COLORS.foreground}>
                    Mar {day}
                  </Typography>
                </Pressable>
              ))}
            </ScrollView>

            <Typography fFamily="interSemiBold600" size={16} mT={24} mB={12}>
              Available times
            </Typography>
            <View style={styles.slotsGrid}>
              {scheduleSlots.map(slot => (
                <Pressable
                  key={slot}
                  style={[styles.slotChip, selectedSlot === slot && styles.slotChipActive]}
                  onPress={() => setSelectedSlot(slot)}>
                  <Typography
                    size={13}
                    fFamily="interMedium500"
                    color={selectedSlot === slot ? COLORS.primaryForeground : COLORS.foreground}>
                    {slot}
                  </Typography>
                </Pressable>
              ))}
            </View>
          </>
        ) : (
          <>
            <Typography fFamily="interSemiBold600" size={16} mB={12}>
              Review booking
            </Typography>
            <View style={styles.summaryCard}>
              {isAppointment ? (
                <Typography fFamily="interSemiBold600" size={15} mB={12}>
                  {event.title}
                </Typography>
              ) : (
                <Typography fFamily="interSemiBold600" size={15} mB={12}>
                  Mentoring session
                </Typography>
              )}
              <View style={styles.metaRow}>
                <Calendar size={14} color={COLORS.mutedForeground} strokeWidth={2} />
                <Typography size={14} color={COLORS.mutedForeground} mL={8}>
                  Mar {selectedDay}, 2026
                </Typography>
              </View>
              <View style={styles.metaRow}>
                <Clock size={14} color={COLORS.mutedForeground} strokeWidth={2} />
                <Typography size={14} color={COLORS.mutedForeground} mL={8}>
                  {selectedSlot}
                </Typography>
              </View>
              {isAppointment ? (
                <View style={styles.metaRow}>
                  <MapPin size={14} color={COLORS.mutedForeground} strokeWidth={2} />
                  <Typography size={14} color={COLORS.mutedForeground} mL={8}>
                    {event.city}
                  </Typography>
                </View>
              ) : null}
            </View>
            <Typography size={13} color={COLORS.mutedForeground} mT={12} LineHeight={20}>
              You'll receive a confirmation and reminder in Notifications before your{' '}
              {isAppointment ? 'appointment' : 'session'}.
            </Typography>
          </>
        )}

        <Pressable
          style={[styles.confirmBtn, !selectedSlot && styles.confirmBtnDisabled]}
          disabled={!selectedSlot}
          onPress={handleConfirm}>
          <Typography size={16} fFamily="interSemiBold600" color={COLORS.primaryForeground}>
            {step === STEPS.SELECT ? 'Continue' : 'Confirm booking'}
          </Typography>
        </Pressable>
      </ScrollView>
    </SafeAreaWrapper>
  );
};

export default ScheduleScreen;

const styles = StyleSheet.create({
  content: {
    padding: Sizer.hSize(16),
    paddingBottom: Sizer.vSize(32),
  },
  eventCard: {
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.xl,
    borderWidth: 1,
    borderColor: COLORS.border,
    overflow: 'hidden',
    marginBottom: Sizer.vSize(20),
  },
  eventImage: {
    width: '100%',
    height: Sizer.vSize(120),
  },
  eventInfo: {
    padding: Sizer.hSize(14),
  },
  typeBadge: {
    alignSelf: 'flex-start',
    backgroundColor: COLORS.primaryMuted,
    borderRadius: RADIUS.full,
    paddingHorizontal: Sizer.hSize(8),
    paddingVertical: Sizer.vSize(4),
  },
  dayRow: {
    flexGrow: 0,
  },
  dayChip: {
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.lg,
    paddingHorizontal: Sizer.hSize(16),
    paddingVertical: Sizer.vSize(12),
    marginRight: Sizer.hSize(8),
    backgroundColor: COLORS.card,
  },
  dayChipActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  slotsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Sizer.hSize(8),
  },
  slotChip: {
    width: '31%',
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.lg,
    paddingVertical: Sizer.vSize(12),
    alignItems: 'center',
    backgroundColor: COLORS.card,
  },
  slotChipActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  summaryCard: {
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.xl,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: Sizer.hSize(16),
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: Sizer.vSize(10),
  },
  confirmBtn: {
    marginTop: Sizer.vSize(32),
    backgroundColor: COLORS.primary,
    borderRadius: RADIUS.full,
    paddingVertical: Sizer.vSize(14),
    alignItems: 'center',
  },
  confirmBtnDisabled: {
    opacity: 0.5,
  },
  confirmedWrap: {
    flex: 1,
    padding: Sizer.hSize(16),
    justifyContent: 'center',
  },
  successIcon: {
    alignSelf: 'center',
    width: Sizer.hSize(88),
    height: Sizer.hSize(88),
    borderRadius: Sizer.hSize(44),
    backgroundColor: COLORS.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
