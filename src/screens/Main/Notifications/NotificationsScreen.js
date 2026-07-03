import React, { useState } from 'react';
import { View, FlatList, StyleSheet } from 'react-native';
//-----
import { SafeAreaWrapper } from '../../../atomComponents';
import { TopBar, FilterTabs, NotificationRow } from '../../../components';
import { COLORS } from '../../../globalStyle/Theme';
import { notifications, notificationFilters } from '../../../constants/mockData';
import useRootNavigation from '../../../hooks/useRootNavigation';

const NotificationsScreen = () => {
  const [activeFilter, setActiveFilter] = useState(0);
  const rootNav = useRootNavigation();

  return (
    <SafeAreaWrapper isPadding={false} bgColor={COLORS.muted} edges={['top']}>
      <View style={styles.container}>
        <TopBar
          onAvatarPress={() => rootNav.navigate('ProfileScreen')}
          onMenuPress={() => rootNav.navigate('MenuScreen')}
        />
        <FilterTabs
          filters={notificationFilters}
          activeIndex={activeFilter}
          onChange={setActiveFilter}
        />
        <FlatList
          data={notifications}
          keyExtractor={item => item.id}
          renderItem={({ item }) => <NotificationRow item={item} />}
          showsVerticalScrollIndicator={false}
          style={styles.list}
        />
      </View>
    </SafeAreaWrapper>
  );
};

export default NotificationsScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'rgba(245, 244, 246, 0.5)',
  },
  list: {
    flex: 1,
    backgroundColor: COLORS.card,
  },
});

