import React, { useEffect, useRef, useState } from 'react';
import { StyleSheet, View, Image, Pressable, Animated } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { ArrowRight } from 'lucide-react-native';
//-----
import { Flex, SafeAreaWrapper, Typography } from '../../atomComponents';
import { Button, WingsLogo, ProgressDots } from '../../components';
import { COLORS, WINDOW } from '../../globalStyle/Theme';
import Sizer from '../../helpers/Sizer';
import { onboardingData } from '../../constants/onboardingData';

const HERO_HEIGHT = WINDOW.height * 0.55;
const SLIDE_FADE_MS = 280;

const OnBoardingScreen = ({ navigation }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const slide = onboardingData[currentIndex];
  const isLastSlide = currentIndex >= onboardingData.length - 1;
  const fadeAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    fadeAnim.setValue(0);
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: SLIDE_FADE_MS,
      useNativeDriver: true,
    }).start();
  }, [currentIndex, fadeAnim]);

  const handleSkip = () => {
    navigation.replace('LoginScreen');
  };

  const handleNext = () => {
    if (!isLastSlide) {
      setCurrentIndex(prev => prev + 1);
      return;
    }

    navigation.replace('LoginScreen');
  };

  return (
    <SafeAreaWrapper isPadding={false} bgColor={COLORS.background}>
      <View style={styles.container}>
        <Flex
          direction="row"
          algItems="center"
          jusContent="space-between"
          extraStyle={styles.header}>
          <WingsLogo height={28} />
          <Pressable onPress={handleSkip} hitSlop={8}>
            <Typography
              size={14}
              fFamily="interSemiBold600"
              color={COLORS.mutedForeground}>
              Skip
            </Typography>
          </Pressable>
        </Flex>

        <View style={styles.heroSection}>
          <Animated.View style={[styles.heroContent, { opacity: fadeAnim }]}>
            <Image
              source={slide.image}
              style={styles.heroImage}
              resizeMode="cover"
            />
            <LinearGradient
              colors={['rgba(253, 252, 254, 0)', COLORS.background]}
              style={styles.heroGradient}
            />
          </Animated.View>
        </View>

        <View style={styles.footer}>
          <ProgressDots
            total={onboardingData.length}
            activeIndex={currentIndex}
          />

          <Animated.View style={[styles.textBlock, { opacity: fadeAnim }]}>
            <Typography
              fFamily="sourceSerifBold700"
              size={22}
              color={COLORS.primary}
              textAlign="center"
              LineHeight={28}
              numberOfLines={1}
              style={styles.title}>
              {slide.title}
            </Typography>
            <Typography
              size={13}
              color={COLORS.mutedForeground}
              textAlign="center"
              mT={6}
              LineHeight={18}
              style={styles.description}>
              {slide.description}
            </Typography>
          </Animated.View>

          <Button
            label={isLastSlide ? 'Get started' : 'Next'}
            onPress={handleNext}
            fontSize={16}
            rightIcon={
              <ArrowRight
                size={18}
                color={COLORS.primaryForeground}
                strokeWidth={2.2}
              />
            }
          />

          <Pressable onPress={handleSkip} style={styles.signInRow}>
            <Typography size={14} color={COLORS.mutedForeground} textAlign="center">
              Already a member?{' '}
              <Typography
                size={14}
                fFamily="interSemiBold600"
                color={COLORS.primary}>
                Sign in
              </Typography>
            </Typography>
          </Pressable>
        </View>
      </View>
    </SafeAreaWrapper>
  );
};

export default OnBoardingScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    paddingHorizontal: Sizer.hSize(20),
    paddingVertical: Sizer.vSize(16),
  },
  heroSection: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  heroContent: {
    height: HERO_HEIGHT,
    width: '100%',
    position: 'relative',
  },
  heroImage: {
    width: '100%',
    height: '100%',
  },
  heroGradient: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: Sizer.vSize(128),
  },
  footer: {
    paddingHorizontal: Sizer.hSize(24),
    paddingBottom: Sizer.vSize(16),
    gap: Sizer.vSize(16),
  },
  textBlock: {
    flexDirection: 'column',
    alignItems: 'center',
    paddingHorizontal: Sizer.hSize(4),
  },
  title: {
    width: '100%',
    maxWidth: Sizer.hSize(340),
  },
  description: {
    width: '100%',
    maxWidth: Sizer.hSize(340),
  },
  signInRow: {
    alignItems: 'center',
    paddingTop: Sizer.vSize(2),
  },
});
