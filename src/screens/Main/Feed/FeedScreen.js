import React, { useCallback } from 'react';
import { View, FlatList, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
//-----
import { SafeAreaWrapper } from '../../../atomComponents';
import {
  TopBar,
  Composer,
  QuickActions,
  PostCard,
  PollCard,
} from '../../../components';
import { COLORS } from '../../../globalStyle/Theme';
import { feedItems } from '../../../constants/mockData';
import useRootNavigation from '../../../hooks/useRootNavigation';

const FeedScreen = () => {
  const rootNav = useRootNavigation();
  const navigation = useNavigation();

  const handleQuickAction = useCallback(
    label => {
      switch (label) {
        case 'Photo':
          rootNav.navigate('CreatePostScreen');
          break;
        case 'Video':
          navigation.navigate('BottomTabs', { screen: 'ReelsScreen' });
          break;
        case 'Event':
          rootNav.navigate('EventsScreen');
          break;
        case 'Article':
          rootNav.navigate('KnowledgeScreen');
          break;
        default:
          break;
      }
    },
    [navigation, rootNav],
  );

  const renderItem = useCallback(
    ({ item }) => {
      if (item.type === 'poll') {
        return (
          <PollCard
            poll={item.poll}
            onPress={() => rootNav.navigate('PollsScreen')}
          />
        );
      }
      return (
        <PostCard
          post={item.post}
          onCommentPress={() =>
            rootNav.navigate('PostDetailScreen', { postId: item.post.id })
          }
          onPress={() =>
            rootNav.navigate('PostDetailScreen', { postId: item.post.id })
          }
        />
      );
    },
    [rootNav],
  );

  const keyExtractor = useCallback(item => item.id, []);

  const ItemSeparator = useCallback(() => <View style={styles.separator} />, []);

  const ListHeader = useCallback(
    () => (
      <View style={styles.composeBlock}>
        <Composer onPress={() => rootNav.navigate('CreatePostScreen')} />
        <QuickActions onPressItem={handleQuickAction} />
      </View>
    ),
    [handleQuickAction, rootNav],
  );

  return (
    <SafeAreaWrapper isPadding={false} bgColor={COLORS.muted} edges={['top']}>
      <View style={styles.container}>
        <TopBar
          onAvatarPress={() => rootNav.navigate('ProfileScreen')}
          onMenuPress={() => rootNav.navigate('MenuScreen')}
        />
        <FlatList
          data={feedItems}
          keyExtractor={keyExtractor}
          renderItem={renderItem}
          ListHeaderComponent={ListHeader}
          ItemSeparatorComponent={ItemSeparator}
          showsVerticalScrollIndicator={false}
          removeClippedSubviews
          initialNumToRender={4}
          maxToRenderPerBatch={4}
          windowSize={7}
          updateCellsBatchingPeriod={50}
        />
      </View>
    </SafeAreaWrapper>
  );
};

export default FeedScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.muted,
  },
  composeBlock: {
    backgroundColor: COLORS.card,
    marginBottom: 8,
  },
  separator: {
    height: 8,
    backgroundColor: COLORS.muted,
  },
});


