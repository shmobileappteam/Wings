import React, { useState } from 'react';
import { View, ScrollView, TextInput, Pressable, StyleSheet } from 'react-native';
import { Mail, Check } from 'lucide-react-native';
import LinearGradient from 'react-native-linear-gradient';
//-----
import { SafeAreaWrapper, Typography } from '../../../atomComponents';
import ScreenHeader from '../../../components/common/ScreenHeader';
import { COLORS, RADIUS } from '../../../globalStyle/Theme';
import Sizer from '../../../helpers/Sizer';
import { newsletters } from '../../../constants/mockData';

const NewsletterScreen = ({ navigation }) => {
  const [email, setEmail] = useState('jessica@wings.com');
  const [subscribed, setSubscribed] = useState({});

  const toggleSubscribe = name => {
    setSubscribed(prev => ({ ...prev, [name]: !prev[name] }));
  };

  return (
    <SafeAreaWrapper isPadding={false} bgColor={COLORS.muted}>
      <ScreenHeader title="Newsletters" onBack={() => navigation.goBack()} />
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.heroCard}>
          <View style={styles.heroIcon}>
            <Mail size={Sizer.hSize(24)} color={COLORS.primary} strokeWidth={2} />
          </View>
          <Typography fFamily="sourceSerifBold700" size={20} mT={12} textAlign="center">
            The Wings Weekly
          </Typography>
          <Typography size={14} color={COLORS.mutedForeground} mT={8} textAlign="center" LineHeight={22}>
            Hand-picked industry news, mentor wisdom and member spotlights — every Sunday
            at 7am EST.
          </Typography>
          <View style={styles.subscribeRow}>
            <TextInput
              value={email}
              onChangeText={setEmail}
              placeholder="your@email.com"
              placeholderTextColor={COLORS.mutedForeground}
              style={styles.emailInput}
              keyboardType="email-address"
              autoCapitalize="none"
            />
            <Pressable style={styles.heroBtn}>
              <Typography size={14} fFamily="interSemiBold600" color={COLORS.primaryForeground}>
                Subscribe
              </Typography>
            </Pressable>
          </View>
        </View>

        <Typography fFamily="interSemiBold600" size={16} mB={12}>
          More from Wings
        </Typography>

        {newsletters.map(item => {
          const isSubscribed = subscribed[item.name];
          return (
            <View key={item.name} style={styles.card}>
              <View style={styles.row}>
                <View style={styles.iconWrap}>
                  <Mail size={Sizer.hSize(16)} color={COLORS.accentGoldForeground} strokeWidth={2} />
                </View>
                <View style={styles.rowInfo}>
                  <Typography fFamily="interSemiBold600" size={14}>
                    {item.name}
                  </Typography>
                  <Typography size={12} color={COLORS.mutedForeground} mT={2}>
                    {item.detail}
                  </Typography>
                </View>
                <Pressable
                  style={[styles.listBtn, isSubscribed && styles.listBtnActive]}
                  onPress={() => toggleSubscribe(item.name)}>
                  {isSubscribed ? (
                    <View style={styles.subscribedInner}>
                      <Check size={12} color={COLORS.primaryForeground} strokeWidth={3} />
                      <Typography size={12} fFamily="interSemiBold600" color={COLORS.primaryForeground}>
                        Subscribed
                      </Typography>
                    </View>
                  ) : (
                    <Typography size={12} fFamily="interSemiBold600" color={COLORS.primary}>
                      Subscribe
                    </Typography>
                  )}
                </Pressable>
              </View>
            </View>
          );
        })}
      </ScrollView>
    </SafeAreaWrapper>
  );
};

export default NewsletterScreen;

const styles = StyleSheet.create({
  content: {
    padding: Sizer.hSize(12),
    paddingBottom: Sizer.vSize(24),
  },
  heroCard: {
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.xl,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: Sizer.hSize(20),
    marginBottom: Sizer.vSize(16),
    alignItems: 'center',
  },
  heroIcon: {
    width: Sizer.hSize(56),
    height: Sizer.hSize(56),
    borderRadius: RADIUS.full,
    backgroundColor: COLORS.primaryMuted,
    alignItems: 'center',
    justifyContent: 'center',
  },
  subscribeRow: {
    flexDirection: 'row',
    gap: Sizer.hSize(8),
    marginTop: Sizer.vSize(16),
    width: '100%',
  },
  emailInput: {
    flex: 1,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.full,
    paddingHorizontal: Sizer.hSize(16),
    paddingVertical: Sizer.vSize(10),
    fontSize: Sizer.fS(14),
    color: COLORS.foreground,
    backgroundColor: COLORS.background,
  },
  heroBtn: {
    backgroundColor: COLORS.primary,
    borderRadius: RADIUS.full,
    paddingHorizontal: Sizer.hSize(20),
    justifyContent: 'center',
  },
  card: {
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.xl,
    borderWidth: 1,
    borderColor: COLORS.border,
    marginBottom: Sizer.vSize(8),
    overflow: 'hidden',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Sizer.hSize(12),
    padding: Sizer.hSize(12),
  },
  iconWrap: {
    width: Sizer.hSize(40),
    height: Sizer.hSize(40),
    borderRadius: RADIUS.full,
    backgroundColor: COLORS.accentGoldMuted,
    alignItems: 'center',
    justifyContent: 'center',
  },
  rowInfo: {
    flex: 1,
  },
  listBtn: {
    borderWidth: 1,
    borderColor: COLORS.primary,
    borderRadius: RADIUS.full,
    paddingHorizontal: Sizer.hSize(12),
    paddingVertical: Sizer.vSize(6),
  },
  listBtnActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  subscribedInner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Sizer.hSize(4),
  },
});
