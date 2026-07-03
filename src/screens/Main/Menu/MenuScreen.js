import React from 'react';
import { View, ScrollView, Image, Pressable, StyleSheet } from 'react-native';
import { ChevronRight, LogOut } from 'lucide-react-native';
//-----
import { SafeAreaWrapper, Typography } from '../../../atomComponents';
import ScreenHeader from '../../../components/common/ScreenHeader';
import { COLORS } from '../../../globalStyle/Theme';
import Sizer from '../../../helpers/Sizer';
import { me } from '../../../constants/mockData';
import { MENU_LINKS, SAVED_ITEMS_LINK } from '../../../constants/navigationRoutes';

const MenuRow = ({ Icon, label, onPress, showChevron = true, destructive = false }) => (
  <Pressable style={styles.listItem} onPress={onPress}>
    <Icon
      size={Sizer.hSize(18)}
      color={destructive ? COLORS.destructive : COLORS.primary}
      strokeWidth={2}
    />
    <Typography
      size={14}
      fFamily="interMedium500"
      color={destructive ? COLORS.destructive : COLORS.foreground}
      style={styles.listLabel}>
      {label}
    </Typography>
    {showChevron ? (
      <ChevronRight size={Sizer.hSize(16)} color={COLORS.mutedForeground} strokeWidth={2} />
    ) : null}
  </Pressable>
);

const MenuScreen = ({ navigation }) => {
  const handleSignOut = () => {
    navigation.reset({
      index: 0,
      routes: [{ name: 'LoginScreen' }],
    });
  };

  return (
    <SafeAreaWrapper isPadding={false} bgColor={COLORS.muted}>
      <ScreenHeader
        title="Menu"
        onBack={() => navigation.goBack()}
        titleStyle={{ color: COLORS.foreground }}
      />
      <ScrollView showsVerticalScrollIndicator={false}>
        <Pressable
          style={styles.profileRow}
          onPress={() => navigation.navigate('ProfileScreen')}>
          <Image source={me.avatar} style={styles.avatar} />
          <View style={styles.profileInfo}>
            <Typography fFamily="sourceSerifBold700" size={16}>
              {me.name}
            </Typography>
            <Typography size={12} color={COLORS.mutedForeground} numberOfLines={1}>
              {me.title}
            </Typography>
            <Typography size={12} fFamily="interSemiBold600" color={COLORS.primary} mT={2}>
              View profile
            </Typography>
          </View>
          <ChevronRight size={Sizer.hSize(18)} color={COLORS.mutedForeground} strokeWidth={2} />
        </Pressable>

        <View style={styles.list}>
          <MenuRow
            Icon={SAVED_ITEMS_LINK.Icon}
            label={SAVED_ITEMS_LINK.label}
            onPress={() => navigation.navigate(SAVED_ITEMS_LINK.screen)}
          />
        </View>

        <View style={styles.list}>
          {MENU_LINKS.map(link => (
            <MenuRow
              key={link.label}
              Icon={link.Icon}
              label={link.label}
              onPress={() => navigation.navigate(link.screen)}
            />
          ))}
        </View>

        <Pressable style={styles.signOut} onPress={handleSignOut}>
          <LogOut size={Sizer.hSize(18)} color={COLORS.destructive} strokeWidth={2} />
          <Typography size={14} fFamily="interMedium500" color={COLORS.destructive}>
            Sign out
          </Typography>
        </Pressable>

        <Typography size={12} color={COLORS.mutedForeground} textAlign="center" mT={24} mB={24}>
          Wings v1.0 · Connect. Collaborate. Grow.
        </Typography>
      </ScrollView>
    </SafeAreaWrapper>
  );
};

export default MenuScreen;

const styles = StyleSheet.create({
  profileRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Sizer.hSize(12),
    backgroundColor: COLORS.card,
    padding: Sizer.hSize(16),
  },
  avatar: {
    width: Sizer.hSize(56),
    height: Sizer.hSize(56),
    borderRadius: Sizer.hSize(28),
  },
  profileInfo: {
    flex: 1,
  },
  list: {
    backgroundColor: COLORS.card,
    marginTop: Sizer.vSize(8),
    borderTopWidth: StyleSheet.hairlineWidth,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderColor: COLORS.border,
  },
  listItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Sizer.hSize(12),
    paddingHorizontal: Sizer.hSize(16),
    paddingVertical: Sizer.vSize(12),
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: COLORS.border,
  },
  listLabel: {
    flex: 1,
  },
  signOut: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Sizer.hSize(12),
    backgroundColor: COLORS.card,
    marginTop: Sizer.vSize(16),
    paddingHorizontal: Sizer.hSize(16),
    paddingVertical: Sizer.vSize(12),
  },
});
