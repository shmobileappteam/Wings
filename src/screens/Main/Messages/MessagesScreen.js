import React from 'react';
import { View, FlatList, Pressable, StyleSheet } from 'react-native';
import { Edit3 } from 'lucide-react-native';
//-----
import { SafeAreaWrapper, Typography, Flex } from '../../../atomComponents';
import { TopBar, ChatRow } from '../../../components';
import { COLORS, RADIUS } from '../../../globalStyle/Theme';
import Sizer from '../../../helpers/Sizer';
import { chats } from '../../../constants/mockData';
import useRootNavigation from '../../../hooks/useRootNavigation';

const MessagesScreen = () => {
  const rootNav = useRootNavigation();

  return (
    <SafeAreaWrapper isPadding={false} bgColor={COLORS.card} edges={['top']}>
      <View style={styles.container}>
        <TopBar
          onAvatarPress={() => rootNav.navigate('ProfileScreen')}
          onMenuPress={() => rootNav.navigate('MenuScreen')}
        />
        <Flex
          direction="row"
          jusContent="space-between"
          algItems="center"
          extraStyle={styles.header}>
          <Typography fFamily="sourceSerifBold700" size={20} color={COLORS.primary}>
            Messages
          </Typography>
          <Pressable style={styles.composeBtn} hitSlop={6}>
            <Edit3
              size={Sizer.hSize(16)}
              color={COLORS.primaryForeground}
              strokeWidth={2}
            />
          </Pressable>
        </Flex>
        <FlatList
          data={chats}
          keyExtractor={item => item.id}
          renderItem={({ item }) => (
            <ChatRow
              chat={item}
              onPress={() =>
                rootNav.navigate('ChatDetailScreen', { chatId: item.id })
              }
            />
          )}
          style={styles.list}
          showsVerticalScrollIndicator={false}
        />
      </View>
    </SafeAreaWrapper>
  );
};

export default MessagesScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.card,
  },
  header: {
    paddingHorizontal: Sizer.hSize(16),
    paddingVertical: Sizer.vSize(12),
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: COLORS.border,
    backgroundColor: COLORS.card,
  },
  composeBtn: {
    width: Sizer.hSize(36),
    height: Sizer.hSize(36),
    borderRadius: RADIUS.full,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  list: {
    flex: 1,
    backgroundColor: COLORS.card,
  },
});
