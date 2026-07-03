import React, { useState } from 'react';
import { View, ScrollView, Pressable, Switch, StyleSheet } from 'react-native';
import { ChevronRight } from 'lucide-react-native';
//-----
import { SafeAreaWrapper, Typography } from '../../../atomComponents';
import ScreenHeader from '../../../components/common/ScreenHeader';
import { COLORS } from '../../../globalStyle/Theme';
import Sizer from '../../../helpers/Sizer';
import { settingsSections } from '../../../constants/mockData';

const SettingsToggle = ({ label, value, onValueChange }) => (
  <View style={styles.toggleRow}>
    <Typography size={14} fFamily="interMedium500">
      {label}
    </Typography>
    <Switch
      value={value}
      onValueChange={onValueChange}
      trackColor={{ false: COLORS.muted, true: COLORS.primary }}
      thumbColor={COLORS.white100}
    />
  </View>
);

const SettingsScreen = ({ navigation }) => {
  const [pushEnabled, setPushEnabled] = useState(true);
  const [emailEnabled, setEmailEnabled] = useState(true);

  return (
    <SafeAreaWrapper isPadding={false} bgColor={COLORS.muted}>
      <ScreenHeader title="Settings" onBack={() => navigation.goBack()} />
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.toggleSection}>
          <SettingsToggle
            label="Push notifications"
            value={pushEnabled}
            onValueChange={setPushEnabled}
          />
          <SettingsToggle
            label="Email weekly digest"
            value={emailEnabled}
            onValueChange={setEmailEnabled}
          />
        </View>

        {settingsSections.map(section => (
          <View key={section.heading} style={styles.section}>
            <Typography
              size={12}
              fFamily="interSemiBold600"
              color={COLORS.mutedForeground}
              mB={8}
              style={styles.sectionHeading}>
              {section.heading.toUpperCase()}
            </Typography>
            {section.items.map((item, index) => (
              <Pressable
                key={item}
                style={[
                  styles.item,
                  index < section.items.length - 1 && styles.itemBorder,
                ]}
                onPress={() => {
                  if (item === 'Manage plan') {
                    navigation.navigate('SubscriptionScreen');
                  }
                }}>
                <Typography size={14} fFamily="interMedium500">
                  {item}
                </Typography>
                <ChevronRight size={Sizer.hSize(16)} color={COLORS.mutedForeground} />
              </Pressable>
            ))}
          </View>
        ))}

        <Typography size={12} color={COLORS.mutedForeground} textAlign="center" mT={24} mB={32}>
          © 2026 Wings, LLC · Privacy · Terms
        </Typography>
      </ScrollView>
    </SafeAreaWrapper>
  );
};

export default SettingsScreen;

const styles = StyleSheet.create({
  toggleSection: {
    backgroundColor: COLORS.card,
    marginTop: Sizer.vSize(8),
    borderTopWidth: StyleSheet.hairlineWidth,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderColor: COLORS.border,
  },
  toggleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Sizer.hSize(16),
    paddingVertical: Sizer.vSize(12),
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: COLORS.border,
  },
  section: {
    backgroundColor: COLORS.card,
    marginTop: Sizer.vSize(8),
    paddingVertical: Sizer.vSize(8),
  },
  sectionHeading: {
    paddingHorizontal: Sizer.hSize(16),
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Sizer.hSize(16),
    paddingVertical: Sizer.vSize(14),
  },
  itemBorder: {
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: COLORS.border,
  },
});
