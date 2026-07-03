import React, { useEffect, useRef } from 'react';
import { View, StyleSheet, Animated } from 'react-native';
import Sizer from '../../helpers/Sizer';
import { COLORS, RADIUS } from '../../globalStyle/Theme';

const DOT_HEIGHT = 6;
const DOT_INACTIVE = Sizer.hSize(6);
const DOT_ACTIVE = Sizer.hSize(32);

const ProgressDots = ({ total, activeIndex }) => {
  const widths = useRef(
    Array.from({ length: total }, (_, index) =>
      new Animated.Value(index === 0 ? DOT_ACTIVE : DOT_INACTIVE),
    ),
  ).current;

  useEffect(() => {
    widths.forEach((anim, index) => {
      Animated.spring(anim, {
        toValue: index === activeIndex ? DOT_ACTIVE : DOT_INACTIVE,
        useNativeDriver: false,
        friction: 8,
        tension: 80,
      }).start();
    });
  }, [activeIndex, widths]);

  return (
    <View style={styles.container}>
      {widths.map((widthAnim, index) => {
        const isActive = index === activeIndex;
        return (
          <Animated.View
            key={index}
            style={[
              styles.dot,
              {
                width: widthAnim,
                backgroundColor: isActive ? COLORS.primary : COLORS.border,
              },
            ]}
          />
        );
      })}
    </View>
  );
};

export default ProgressDots;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: Sizer.hSize(8),
  },
  dot: {
    height: Sizer.hSize(DOT_HEIGHT),
    borderRadius: RADIUS.full,
  },
});
