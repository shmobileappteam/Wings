import React from 'react';
import { Pressable, StyleSheet, View, Image } from 'react-native';
//-----
import { Typography } from '../../atomComponents';
import { COLORS, RADIUS } from '../../globalStyle/Theme';
import { me } from '../../constants/mockData';

const Composer = ({ onPress }) => {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.container, pressed && styles.pressed]}>
      <Image source={me.avatar} style={styles.avatar} />
      <View style={styles.input}>
        <Typography size={14} color={COLORS.mutedForeground}>
          Share your insight…
        </Typography>
      </View>
    </Pressable>
  );
};

export default Composer;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 16,
    paddingTop: 14,
    paddingBottom: 6,
  },
  pressed: {
    opacity: 0.85,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
  },
  input: {
    flex: 1,
    borderWidth: StyleSheet.hairlineWidth * 2,
    borderColor: COLORS.border,
    borderRadius: RADIUS.full,
    paddingHorizontal: 16,
    paddingVertical: 10,
    backgroundColor: COLORS.background,
    justifyContent: 'center',
    minHeight: 40,
  },
});
