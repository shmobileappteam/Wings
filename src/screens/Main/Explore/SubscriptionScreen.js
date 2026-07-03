import React from 'react';
import { View, ScrollView, Pressable, StyleSheet } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { Crown, Check } from 'lucide-react-native';
//-----
import { SafeAreaWrapper, Typography } from '../../../atomComponents';
import ScreenHeader from '../../../components/common/ScreenHeader';
import { COLORS, RADIUS, GRADIENTS } from '../../../globalStyle/Theme';
import { subscriptionPlans } from '../../../constants/mockData';

const SubscriptionScreen = ({ navigation }) => {
  const onPlanPress = plan => {
    if (plan.cta === 'Current plan') {
      return;
    }
    navigation.navigate('CheckoutScreen');
  };

  return (
    <SafeAreaWrapper isPadding={false} bgColor={COLORS.muted}>
      <ScreenHeader title="Wings Premium" onBack={() => navigation.goBack()} />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scroll}>
        {/* Brand hero — gradient behind content (iOS-safe) */}
        <View style={styles.hero}>
          <LinearGradient
            colors={GRADIENTS.brand}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={StyleSheet.absoluteFillObject}
            pointerEvents="none"
          />
          <Crown size={36} color={COLORS.accentGold} strokeWidth={1.8} />
          <Typography
            fFamily="sourceSerifBold700"
            size={24}
            color={COLORS.primaryForeground}
            textAlign="center"
            style={styles.heroTitle}>
            Invest in your career
          </Typography>
          <Typography
            size={14}
            color={COLORS.primaryForeground}
            textAlign="center"
            style={styles.heroSub}>
            Join 28,000+ women in insurance growing with Wings Premium.
          </Typography>
        </View>

        {/* Plans */}
        <View style={styles.plans}>
          {subscriptionPlans.map(plan => (
            <View
              key={plan.name}
              style={[styles.planCard, plan.primary && styles.planCardPrimary]}>
              <View style={styles.planHeader}>
                <View style={styles.planTitleRow}>
                  <Typography
                    fFamily="sourceSerifBold700"
                    size={20}
                    color={COLORS.foreground}>
                    {plan.name}
                  </Typography>
                  {plan.badge ? (
                    <View style={styles.badge}>
                      <Typography
                        size={10}
                        fFamily="interBold700"
                        color={COLORS.accentGoldForeground}>
                        {plan.badge}
                      </Typography>
                    </View>
                  ) : null}
                </View>
                <View style={styles.priceRow}>
                  <Typography
                    fFamily="sourceSerifBold700"
                    size={24}
                    color={COLORS.foreground}>
                    {plan.price}
                  </Typography>
                  <Typography size={12} color={COLORS.mutedForeground}>
                    {plan.per}
                  </Typography>
                </View>
              </View>

              <View style={styles.features}>
                {plan.features.map(feature => (
                  <View key={feature} style={styles.featureRow}>
                    <Check
                      size={16}
                      color={COLORS.success}
                      strokeWidth={2.5}
                      style={styles.checkIcon}
                    />
                    <Typography
                      size={14}
                      color={COLORS.foreground}
                      style={styles.featureText}>
                      {feature}
                    </Typography>
                  </View>
                ))}
              </View>

              <Pressable
                style={({ pressed }) => [
                  styles.ctaBtn,
                  plan.primary ? styles.ctaBtnPrimary : styles.ctaBtnOutline,
                  plan.cta === 'Current plan' && styles.ctaBtnCurrent,
                  pressed && styles.pressed,
                ]}
                disabled={plan.cta === 'Current plan'}
                onPress={() => onPlanPress(plan)}>
                <Typography
                  size={14}
                  fFamily="interSemiBold600"
                  color={
                    plan.primary
                      ? COLORS.primaryForeground
                      : COLORS.foreground
                  }
                  textAlign="center">
                  {plan.cta}
                </Typography>
              </Pressable>
            </View>
          ))}
        </View>

        <Typography
          size={12}
          color={COLORS.mutedForeground}
          textAlign="center"
          style={styles.footer}>
          Secured by Stripe. Cancel anytime.
        </Typography>
      </ScrollView>
    </SafeAreaWrapper>
  );
};

export default SubscriptionScreen;

const styles = StyleSheet.create({
  scroll: {
    paddingBottom: 24,
  },
  hero: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: 24,
    paddingVertical: 32,
    alignItems: 'center',
  },
  heroTitle: {
    marginTop: 8,
  },
  heroSub: {
    marginTop: 4,
    opacity: 0.9,
    maxWidth: 320,
  },
  plans: {
    padding: 12,
    gap: 12,
  },
  planCard: {
    backgroundColor: COLORS.card,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 20,
  },
  planCardPrimary: {
    borderColor: COLORS.primary,
    borderWidth: 2,
    // ring-primary/20
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 2,
  },
  planHeader: {
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'space-between',
    gap: 12,
  },
  planTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexShrink: 1,
    gap: 8,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 2,
  },
  badge: {
    backgroundColor: COLORS.accentGold,
    borderRadius: RADIUS.full,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  features: {
    marginTop: 12,
    gap: 8,
  },
  featureRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
  },
  checkIcon: {
    marginTop: 2,
  },
  featureText: {
    flex: 1,
  },
  ctaBtn: {
    marginTop: 16,
    borderRadius: RADIUS.full,
    paddingVertical: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  ctaBtnPrimary: {
    backgroundColor: COLORS.primary,
  },
  ctaBtnOutline: {
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.card,
  },
  ctaBtnCurrent: {
    opacity: 0.85,
  },
  pressed: {
    opacity: 0.88,
  },
  footer: {
    paddingHorizontal: 24,
    marginTop: 4,
  },
});
