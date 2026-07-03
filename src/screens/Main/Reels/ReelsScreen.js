import React, {
  useState,
  useCallback,
  useRef,
  useMemo,
} from 'react';
import { StyleSheet, View } from 'react-native';
import { FlatList } from 'react-native-gesture-handler';
import { useIsFocused } from '@react-navigation/native';
//-----
import ReelItem from '../../../components/reels/ReelItem';
import { COLORS } from '../../../globalStyle/Theme';
import { reels } from '../../../constants/mockData';

const reelsData = reels.concat(reels);

const VIEWABILITY_CONFIG = {
  itemVisiblePercentThreshold: 80,
  minimumViewTime: 80,
};

const ReelsScreen = () => {
  const isTabFocused = useIsFocused();
  const [viewportHeight, setViewportHeight] = useState(0);
  const [activeIndex, setActiveIndex] = useState(0);
  const activeIndexRef = useRef(0);

  const onLayout = useCallback(event => {
    setViewportHeight(event.nativeEvent.layout.height);
  }, []);

  const onViewableItemsChanged = useRef(({ viewableItems }) => {
    if (viewableItems.length === 0) {
      return;
    }
    const nextIndex = viewableItems[0]?.index ?? 0;
    if (nextIndex !== activeIndexRef.current) {
      activeIndexRef.current = nextIndex;
      setActiveIndex(nextIndex);
    }
  }).current;

  const renderItem = useCallback(
    ({ item, index }) => (
      <ReelItem
        reel={item}
        height={viewportHeight}
        isActive={isTabFocused && index === activeIndex}
      />
    ),
    [viewportHeight, activeIndex, isTabFocused],
  );

  const getItemLayout = useCallback(
    (_, index) => ({
      length: viewportHeight,
      offset: viewportHeight * index,
      index,
    }),
    [viewportHeight],
  );

  const keyExtractor = useCallback(
    (item, index) => `${item.id}-${index}`,
    [],
  );

  const listProps = useMemo(
    () => ({
      initialNumToRender: 1,
      maxToRenderPerBatch: 2,
      windowSize: 3,
      removeClippedSubviews: true,
      scrollEventThrottle: 16,
    }),
    [],
  );

  return (
    <View style={styles.container} onLayout={onLayout}>
      {viewportHeight > 0 ? (
        <FlatList
          data={reelsData}
          keyExtractor={keyExtractor}
          renderItem={renderItem}
          extraData={{ activeIndex, isTabFocused }}
          getItemLayout={getItemLayout}
          onViewableItemsChanged={onViewableItemsChanged}
          viewabilityConfig={VIEWABILITY_CONFIG}
          pagingEnabled
          decelerationRate="fast"
          disableIntervalMomentum
          showsVerticalScrollIndicator={false}
          bounces={false}
          overScrollMode="never"
          nestedScrollEnabled
          {...listProps}
        />
      ) : null}
    </View>
  );
};

export default ReelsScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.black100,
  },
});
