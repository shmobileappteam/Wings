import React, { useEffect, useRef } from 'react';
import { Animated, StyleSheet, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
//-------------
import { Container, Typography } from '../../atomComponents';
import { WingsLogo } from '../../components';
import { COLORS } from '../../globalStyle/Theme';
import Sizer from '../../helpers/Sizer';

const SPLASH_DELAY_MS = 1800;

const SplashScreen = () => {
  const navigation = useNavigation();
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.9)).current;
  const dotAnims = useRef([
    new Animated.Value(0.4),
    new Animated.Value(0.4),
    new Animated.Value(0.4),
  ]).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 700,
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 700,
        useNativeDriver: true,
      }),
    ]).start();

    dotAnims.forEach((anim, index) => {
      Animated.loop(
        Animated.sequence([
          Animated.delay(index * 150),
          Animated.timing(anim, {
            toValue: 1,
            duration: 600,
            useNativeDriver: true,
          }),
          Animated.timing(anim, {
            toValue: 0.4,
            duration: 600,
            useNativeDriver: true,
          }),
        ]),
      ).start();
    });
  }, [fadeAnim, scaleAnim, dotAnims]);

  useEffect(() => {
    const timer = setTimeout(() => {
      navigation.replace('OnBoardingScreen');
    }, SPLASH_DELAY_MS);

    return () => clearTimeout(timer);
  }, [navigation]);

  return (
    <Container isPadding={false} conStyle={styles.container}>
      <Animated.View
        style={[
          styles.content,
          {
            opacity: fadeAnim,
            transform: [{ scale: scaleAnim }],
          },
        ]}>
        <View style={styles.logoWrap}>
          <WingsLogo height={80} />
        </View>
        <Typography
          fFamily="sourceSerifItalic"
          size={24}
          color={COLORS.accentGold}
          textAlign="center"
          mT={32}>
          Connect. Collaborate. Grow.
        </Typography>
      </Animated.View>

      <View style={styles.dotsRow}>
        {dotAnims.map((anim, index) => (
          <Animated.View
            key={index}
            style={[
              styles.dot,
              {
                opacity: anim,
              },
            ]}
          />
        ))}
      </View>
    </Container>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.white100,
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoWrap: {
    borderRadius: Sizer.fS(24),
    paddingHorizontal: Sizer.hSize(32),
    paddingVertical: Sizer.vSize(40),
  },
  dotsRow: {
    position: 'absolute',
    bottom: Sizer.vSize(48),
    flexDirection: 'row',
    gap: Sizer.hSize(4),
  },
  dot: {
    width: Sizer.hSize(6),
    height: Sizer.hSize(6),
    borderRadius: Sizer.hSize(3),
    backgroundColor: COLORS.primary,
  },
});

export default SplashScreen;
