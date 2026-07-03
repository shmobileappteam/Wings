import React from 'react';
import { View, Pressable, StyleSheet } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  Home,
  Users,
  PlaySquare,
  Bell,
  MessageCircle,
} from 'lucide-react-native';
//------------
import { Typography } from '../atomComponents';
import { COLORS, WINDOW } from '../globalStyle/Theme';
import Sizer from '../helpers/Sizer';
import {
  FeedScreen,
  NetworkScreen,
  ReelsScreen,
  NotificationsScreen,
  MessagesScreen,
} from '../screens';

const Tab = createBottomTabNavigator();

const TAB_CONFIG = [
  { name: 'FeedScreen', label: 'Home', Icon: Home },
  { name: 'NetworkScreen', label: 'Network', Icon: Users },
  { name: 'ReelsScreen', label: 'Video', Icon: PlaySquare },
  { name: 'NotificationsScreen', label: 'Alerts', Icon: Bell },
  { name: 'MessagesScreen', label: 'Chat', Icon: MessageCircle },
];

const BottomNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarHideOnKeyboard: true,
      }}
      tabBar={props => <WingsTabBar {...props} />}
      initialRouteName="FeedScreen">
      <Tab.Screen name="FeedScreen" component={FeedScreen} />
      <Tab.Screen name="NetworkScreen" component={NetworkScreen} />
      <Tab.Screen name="ReelsScreen" component={ReelsScreen} />
      <Tab.Screen name="NotificationsScreen" component={NotificationsScreen} />
      <Tab.Screen name="MessagesScreen" component={MessagesScreen} />
    </Tab.Navigator>
  );
};

const WingsTabBar = ({ state, navigation }) => {
  const insets = useSafeAreaInsets();
  const activeRoute = state.routes[state.index]?.name;
  const isReels = activeRoute === 'ReelsScreen';

  return (
    <View
      style={[
        styles.tabBar,
        isReels && styles.tabBarDark,
        { paddingBottom: Math.max(insets.bottom, Sizer.vSize(8)) },
      ]}>
      {state.routes.map((route, index) => {
        const config = TAB_CONFIG.find(item => item.name === route.name);
        const isFocused = state.index === index;
        const Icon = config?.Icon;
        const color = isReels
          ? isFocused
            ? COLORS.white100
            : 'rgba(255, 255, 255, 0.55)'
          : isFocused
            ? COLORS.primary
            : COLORS.mutedForeground;

        const onPress = () => {
          const event = navigation.emit({
            type: 'tabPress',
            target: route.key,
            canPreventDefault: true,
          });

          if (!isFocused && !event.defaultPrevented) {
            navigation.navigate(route.name);
          }
        };

        return (
          <Pressable
            key={route.key}
            onPress={onPress}
            style={styles.tabItem}
            accessibilityRole="button"
            accessibilityState={{ selected: isFocused }}>
            {Icon ? (
              <Icon
                size={Sizer.hSize(20)}
                color={color}
                strokeWidth={isFocused ? 2.5 : 1.8}
              />
            ) : null}
            <Typography
              size={10}
              fFamily={isFocused ? 'interSemiBold600' : 'interRegular400'}
              color={color}
              textAlign="center"
              style={styles.tabLabel}>
              {config?.label}
            </Typography>
          </Pressable>
        );
      })}
    </View>
  );
};

export default BottomNavigator;

const styles = StyleSheet.create({
  tabBar: {
    flexDirection: 'row',
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: COLORS.border,
    backgroundColor: COLORS.card,
    width: WINDOW.width,
    paddingTop: Sizer.vSize(8),
  },
  tabBarDark: {
    backgroundColor: COLORS.black100,
    borderTopColor: 'rgba(255, 255, 255, 0.12)',
  },
  tabItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: Sizer.vSize(2),
    paddingVertical: Sizer.vSize(2),
  },
  tabLabel: {
    marginTop: Sizer.vSize(2),
  },
});
