import React from 'react';
import { View, Image, TextInput, Pressable, StyleSheet, Platform } from 'react-native';
//-----
import { COLORS, RADIUS } from '../globalStyle/Theme';
import { me } from '../constants/mockData';
import {
  FEED_ICONS,
  FEED_ICON_SIZES,
  FEED_ICON_STROKE,
} from '../constants/feedIcons';

const TopBar = ({ title, onAvatarPress, onMenuPress }) => {
  const SearchIcon = FEED_ICONS.topBar.search;
  const MenuIcon = FEED_ICONS.topBar.menu;

  return (
    <View style={styles.header}>
      <Pressable onPress={onAvatarPress} hitSlop={8} style={styles.avatarBtn}>
        <Image source={me.avatar} style={styles.avatar} />
      </Pressable>

      <View style={styles.searchWrap}>
        <SearchIcon
          size={FEED_ICON_SIZES.search}
          color={COLORS.mutedForeground}
          strokeWidth={FEED_ICON_STROKE}
        />
        <TextInput
          placeholder={title ?? 'Search Wings'}
          placeholderTextColor={COLORS.mutedForeground}
          style={styles.searchInput}
          returnKeyType="search"
          clearButtonMode="while-editing"
        />
      </View>

      <Pressable
        onPress={onMenuPress}
        style={({ pressed }) => [styles.menuBtn, pressed && styles.pressed]}
        hitSlop={8}>
        <MenuIcon
          size={FEED_ICON_SIZES.menu}
          color={COLORS.mutedForeground}
          strokeWidth={FEED_ICON_STROKE}
        />
      </Pressable>
    </View>
  );
};

export default TopBar;

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: COLORS.border,
    backgroundColor: COLORS.card,
    ...Platform.select({
      ios: {
        shadowColor: COLORS.black100,
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.04,
        shadowRadius: 2,
      },
      android: {
        elevation: 1,
      },
    }),
  },
  avatarBtn: {
    borderRadius: 18,
  },
  avatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    borderWidth: 2,
    borderColor: 'rgba(81, 52, 109, 0.18)',
  },
  searchWrap: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.muted,
    borderRadius: RADIUS.full,
    paddingHorizontal: 12,
    height: 36,
    gap: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    color: COLORS.foreground,
    padding: 0,
    margin: 0,
    ...Platform.select({
      android: { includeFontPadding: false },
    }),
  },
  menuBtn: {
    width: 36,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 18,
  },
  pressed: {
    backgroundColor: COLORS.muted,
  },
});
