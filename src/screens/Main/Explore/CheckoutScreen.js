import React, { useState } from 'react';
import { View, ScrollView, Pressable, StyleSheet } from 'react-native';
//-----
import { SafeAreaWrapper, Typography } from '../../../atomComponents';
import ScreenHeader from '../../../components/common/ScreenHeader';
import { COLORS, RADIUS } from '../../../globalStyle/Theme';
import Sizer from '../../../helpers/Sizer';

const CheckoutScreen = ({ navigation }) => {
  const [selectedPlan] = useState('Premium — $19/mo');

  return (
    <SafeAreaWrapper isPadding={false} bgColor={COLORS.muted}>
      <ScreenHeader title="Checkout" onBack={() => navigation.goBack()} />
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.summaryCard}>
          <Typography fFamily="interSemiBold600" size={16}>
            Order summary
          </Typography>
          <View style={styles.summaryRow}>
            <Typography size={14}>{selectedPlan}</Typography>
            <Typography fFamily="interSemiBold600" size={14}>
              $19.00
            </Typography>
          </View>
          <View style={styles.summaryRow}>
            <Typography size={14} color={COLORS.mutedForeground}>
              7-day free trial
            </Typography>
            <Typography size={14} color={COLORS.success}>
              −$19.00
            </Typography>
          </View>
          <View style={[styles.summaryRow, styles.totalRow]}>
            <Typography fFamily="interSemiBold600" size={16}>
              Due today
            </Typography>
            <Typography fFamily="interBold700" size={16}>
              $0.00
            </Typography>
          </View>
        </View>

        <Typography fFamily="interSemiBold600" size={16} mT={16} mB={12}>
          Payment method
        </Typography>
        <Pressable style={styles.paymentOption}>
          <Typography size={14}>💳 ···· 4242</Typography>
          <Typography size={12} color={COLORS.primary}>
            Change
          </Typography>
        </Pressable>

        <Pressable style={styles.confirmBtn} onPress={() => navigation.goBack()}>
          <Typography size={16} fFamily="interSemiBold600" color={COLORS.primaryForeground}>
            Start free trial
          </Typography>
        </Pressable>

        <Typography size={12} color={COLORS.mutedForeground} textAlign="center" mT={16} LineHeight={18}>
          By confirming, you agree to our Terms of Service. Your subscription renews at $19/mo after
          the trial.
        </Typography>
      </ScrollView>
    </SafeAreaWrapper>
  );
};

export default CheckoutScreen;

const styles = StyleSheet.create({
  content: {
    padding: Sizer.hSize(16),
    paddingBottom: Sizer.vSize(32),
  },
  summaryCard: {
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.xl,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: Sizer.hSize(16),
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: Sizer.vSize(12),
  },
  totalRow: {
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: COLORS.border,
    paddingTop: Sizer.vSize(12),
    marginTop: Sizer.vSize(16),
  },
  paymentOption: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.lg,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: Sizer.hSize(16),
  },
  confirmBtn: {
    marginTop: Sizer.vSize(24),
    backgroundColor: COLORS.primary,
    borderRadius: RADIUS.full,
    paddingVertical: Sizer.vSize(14),
    alignItems: 'center',
  },
});
