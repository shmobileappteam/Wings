import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
//------
import {
  SplashScreen,
  OnBoardingScreen,
  LoginScreen,
  SignupScreen,
  ForgotPasswordScreen,
  CreatePostScreen,
  PostDetailScreen,
  GroupsScreen,
  GroupDetailScreen,
  ChatDetailScreen,
  ProfileScreen,
  MenuScreen,
  SavedItemsScreen,
  MyAppointmentsScreen,
  EventsScreen,
  EventDetailScreen,
  KnowledgeScreen,
  MentoringScreen,
  PodcastsScreen,
  PollsScreen,
  NewsletterScreen,
  SubscriptionScreen,
  CheckoutScreen,
  ScheduleScreen,
  SettingsScreen,
  SupportScreen,
} from '../screens';
import BottomNavigator from './BottomNavigator';
import { COLORS } from '../globalStyle/Theme';

const Stack = createNativeStackNavigator();

const stackScreenOptions = {
  headerShown: false,
  animation: 'slide_from_right',
  navigationBarColor: COLORS.mainBg,
};

const StackNavigator = () => {
  return (
    <Stack.Navigator
      screenOptions={stackScreenOptions}
      initialRouteName="SplashScreen">
      <Stack.Screen name="SplashScreen" component={SplashScreen} />
      <Stack.Screen name="OnBoardingScreen" component={OnBoardingScreen} />
      <Stack.Screen
        name="LoginScreen"
        options={{ animation: 'fade' }}
        component={LoginScreen}
      />
      <Stack.Screen name="SignupScreen" component={SignupScreen} />
      <Stack.Screen
        name="ForgotPasswordScreen"
        options={{ animation: 'slide_from_bottom' }}
        component={ForgotPasswordScreen}
      />
      <Stack.Screen
        name="BottomTabs"
        options={{ animation: 'fade' }}
        component={BottomNavigator}
      />

      <Stack.Screen name="MenuScreen" component={MenuScreen} />
      <Stack.Screen name="SavedItemsScreen" component={SavedItemsScreen} />
      <Stack.Screen name="MyAppointmentsScreen" component={MyAppointmentsScreen} />
      <Stack.Screen name="ProfileScreen" component={ProfileScreen} />
      <Stack.Screen name="CreatePostScreen" component={CreatePostScreen} />
      <Stack.Screen name="PostDetailScreen" component={PostDetailScreen} />
      <Stack.Screen name="ChatDetailScreen" component={ChatDetailScreen} />
      <Stack.Screen name="GroupsScreen" component={GroupsScreen} />
      <Stack.Screen name="GroupDetailScreen" component={GroupDetailScreen} />
      <Stack.Screen name="EventsScreen" component={EventsScreen} />
      <Stack.Screen name="EventDetailScreen" component={EventDetailScreen} />
      <Stack.Screen name="KnowledgeScreen" component={KnowledgeScreen} />
      <Stack.Screen name="MentoringScreen" component={MentoringScreen} />
      <Stack.Screen name="PodcastsScreen" component={PodcastsScreen} />
      <Stack.Screen name="PollsScreen" component={PollsScreen} />
      <Stack.Screen name="NewsletterScreen" component={NewsletterScreen} />
      <Stack.Screen name="SubscriptionScreen" component={SubscriptionScreen} />
      <Stack.Screen name="CheckoutScreen" component={CheckoutScreen} />
      <Stack.Screen name="ScheduleScreen" component={ScheduleScreen} />
      <Stack.Screen name="SettingsScreen" component={SettingsScreen} />
      <Stack.Screen name="SupportScreen" component={SupportScreen} />
    </Stack.Navigator>
  );
};

export default StackNavigator;
