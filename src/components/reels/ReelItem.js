import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  View,
  Image,
  Pressable,
  StyleSheet,
  Animated,
  Easing,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import LinearGradient from 'react-native-linear-gradient';
import {
  Heart,
  MessageCircle,
  Send,
  Bookmark,
  X,
  Play,
} from 'lucide-react-native';
//-----
import { Flex, Typography } from '../../atomComponents';
import { COLORS, RADIUS, WINDOW } from '../../globalStyle/Theme';
import Sizer from '../../helpers/Sizer';

const ReelItem = ({ reel, height, isActive }) => {
  const navigation = useNavigation();
  const insets = useSafeAreaInsets();
  const [isPlaying, setIsPlaying] = useState(true);
  const [isLiked, setIsLiked] = useState(false);

  const scaleAnim = useRef(new Animated.Value(1)).current;
  const playOpacity = useRef(new Animated.Value(0)).current;
  const likeScale = useRef(new Animated.Value(1)).current;
  const kenBurnsLoop = useRef(null);

  const stopKenBurns = useCallback(() => {
    kenBurnsLoop.current?.stop();
    kenBurnsLoop.current = null;
    scaleAnim.stopAnimation();
    scaleAnim.setValue(1);
  }, [scaleAnim]);

  const startKenBurns = useCallback(() => {
    stopKenBurns();
    kenBurnsLoop.current = Animated.loop(
      Animated.sequence([
        Animated.timing(scaleAnim, {
          toValue: 1.06,
          duration: 9000,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
        Animated.timing(scaleAnim, {
          toValue: 1,
          duration: 9000,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
      ]),
    );
    kenBurnsLoop.current.start();
  }, [scaleAnim, stopKenBurns]);

  useEffect(() => {
    if (isActive) {
      setIsPlaying(true);
    } else {
      setIsPlaying(false);
      stopKenBurns();
    }
  }, [isActive, stopKenBurns]);

  useEffect(() => {
    Animated.timing(playOpacity, {
      toValue: isPlaying ? 0 : 1,
      duration: 200,
      useNativeDriver: true,
    }).start();

    if (isActive && isPlaying) {
      startKenBurns();
    } else {
      stopKenBurns();
    }

    return stopKenBurns;
  }, [isActive, isPlaying, playOpacity, startKenBurns, stopKenBurns]);

  const togglePlay = useCallback(() => {
    setIsPlaying(prev => !prev);
  }, []);

  const handleLike = useCallback(() => {
    setIsLiked(prev => !prev);
    likeScale.setValue(0.85);
    Animated.spring(likeScale, {
      toValue: 1,
      friction: 4,
      tension: 120,
      useNativeDriver: true,
    }).start();
  }, [likeScale]);

  const likeCount = reel.likes + (isLiked ? 1 : 0);

  const actions = [
    {
      key: 'like',
      Icon: Heart,
      label: likeCount.toLocaleString(),
      onPress: handleLike,
      filled: isLiked,
      color: isLiked ? COLORS.rose : COLORS.white100,
    },
    { key: 'comment', Icon: MessageCircle, label: String(reel.comments ?? 284) },
    { key: 'share', Icon: Send, label: 'Share' },
    { key: 'save', Icon: Bookmark, label: 'Save' },
  ];

  return (
    <View style={[styles.container, { height }]}>
      <Pressable style={styles.mediaTap} onPress={togglePlay}>
        <Animated.Image
          source={reel.image}
          style={[styles.image, { transform: [{ scale: scaleAnim }] }]}
          resizeMode="cover"
          fadeDuration={0}
        />
        <LinearGradient
          colors={['rgba(0,0,0,0.4)', 'rgba(0,0,0,0.08)', 'rgba(0,0,0,0.8)']}
          locations={[0, 0.45, 1]}
          style={styles.gradient}
          pointerEvents="none"
        />
      </Pressable>

      <Pressable
        style={[styles.closeBtn, { top: insets.top + Sizer.vSize(8) }]}
        onPress={() => navigation.navigate('FeedScreen')}
        hitSlop={8}>
        <X size={Sizer.hSize(18)} color={COLORS.white100} strokeWidth={2} />
      </Pressable>

      <Animated.View
        style={[styles.playBtn, { opacity: playOpacity }]}
        pointerEvents={isPlaying ? 'none' : 'auto'}>
        <Pressable onPress={togglePlay} style={styles.playBtnInner}>
          <Play
            size={Sizer.hSize(28)}
            color={COLORS.white100}
            fill={COLORS.white100}
            strokeWidth={0}
          />
        </Pressable>
      </Animated.View>

      <View style={styles.actions} pointerEvents="box-none">
        {actions.map(({ key, Icon, label, onPress, filled, color }) => (
          <Pressable
            key={key}
            style={styles.actionItem}
            onPress={onPress}
            hitSlop={6}>
            {key === 'like' ? (
              <Animated.View style={{ transform: [{ scale: likeScale }] }}>
                <Icon
                  size={Sizer.hSize(26)}
                  color={color}
                  fill={filled ? color : 'transparent'}
                  strokeWidth={1.8}
                />
              </Animated.View>
            ) : (
              <Icon size={Sizer.hSize(26)} color={COLORS.white100} strokeWidth={1.8} />
            )}
            <Typography size={11} fFamily="interSemiBold600" color={COLORS.white100}>
              {label}
            </Typography>
          </Pressable>
        ))}
      </View>

      <View style={styles.footer} pointerEvents="box-none">
        <Flex direction="row" algItems="center" gap={8}>
          <Image source={reel.author.avatar} style={styles.avatar} />
          <Typography size={14} fFamily="interSemiBold600" color={COLORS.white100}>
            {reel.author.name}
          </Typography>
          <Pressable style={styles.followBtn}>
            <Typography size={12} fFamily="interSemiBold600" color={COLORS.white100}>
              Follow
            </Typography>
          </Pressable>
        </Flex>
        <Typography size={14} color={COLORS.white100} mT={8} LineHeight={22}>
          {reel.caption}
        </Typography>
      </View>
    </View>
  );
};

export default React.memo(ReelItem);

const styles = StyleSheet.create({
  container: {
    width: WINDOW.width,
    backgroundColor: COLORS.black100,
    overflow: 'hidden',
  },
  mediaTap: {
    ...StyleSheet.absoluteFillObject,
  },
  image: {
    width: '100%',
    height: '100%',
    opacity: 0.92,
  },
  gradient: {
    ...StyleSheet.absoluteFillObject,
  },
  closeBtn: {
    position: 'absolute',
    right: Sizer.hSize(12),
    width: Sizer.hSize(48),
    height: Sizer.hSize(48),
    borderRadius: Sizer.hSize(24),
    backgroundColor: 'rgba(0,0,0,0.4)',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 2,
  },
  playBtn: {
    position: 'absolute',
    alignSelf: 'center',
    top: '42%',
    zIndex: 1,
  },
  playBtnInner: {
    width: Sizer.hSize(64),
    height: Sizer.hSize(64),
    borderRadius: Sizer.hSize(32),
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  actions: {
    position: 'absolute',
    right: Sizer.hSize(12),
    bottom: Sizer.vSize(96),
    gap: Sizer.vSize(20),
    alignItems: 'center',
    zIndex: 2,
  },
  actionItem: {
    alignItems: 'center',
    gap: Sizer.vSize(4),
  },
  footer: {
    position: 'absolute',
    left: Sizer.hSize(16),
    right: Sizer.hSize(72),
    bottom: Sizer.vSize(16),
    zIndex: 2,
  },
  avatar: {
    width: Sizer.hSize(36),
    height: Sizer.hSize(36),
    borderRadius: Sizer.hSize(18),
    borderWidth: 2,
    borderColor: COLORS.white100,
  },
  followBtn: {
    borderWidth: 1,
    borderColor: COLORS.white100,
    borderRadius: RADIUS.full,
    paddingHorizontal: Sizer.hSize(12),
    paddingVertical: Sizer.vSize(2),
  },
});
