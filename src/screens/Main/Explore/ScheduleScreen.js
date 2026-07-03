import React, { useState } from 'react';
import { View, ScrollView, Pressable, StyleSheet } from 'react-native';
//-----
import { SafeAreaWrapper, Typography } from '../../../atomComponents';
import ScreenHeader from '../../../components/common/ScreenHeader';
import { COLORS, RADIUS } from '../../../globalStyle/Theme';
import Sizer from '../../../helpers/Sizer';
import { scheduleDays, scheduleSlots } from '../../../constants/mockData';

const ScheduleScreen = ({ navigation }) => {
  const [selectedDay, setSelectedDay] = useState(scheduleDays[2]);
  const [selectedSlot, setSelectedSlot] = useState(null);

  return (
    <SafeAreaWrapper isPadding={false} bgColor={COLORS.muted}>
      <ScreenHeader title="Schedule session" onBack={() => navigation.goBack()} />
      <ScrollView contentContainerStyle={styles.content}>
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

        <Pressable
          style={[styles.confirmBtn, !selectedSlot && styles.confirmBtnDisabled]}
          disabled={!selectedSlot}
          onPress={() => navigation.goBack()}>
          <Typography size={16} fFamily="interSemiBold600" color={COLORS.primaryForeground}>
            Confirm booking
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
});
