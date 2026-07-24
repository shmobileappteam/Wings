import {
  Users,
  Crown,
  Calendar,
  CalendarClock,
  BookOpen,
  Headphones,
  BarChart3,
  Mail,
  HelpCircle,
  Settings,
  Bookmark,
} from 'lucide-react-native';

export const EXPLORE_ROUTES = {
  events: 'EventsScreen',
  mentoring: 'MentoringScreen',
  knowledge: 'KnowledgeScreen',
  podcasts: 'PodcastsScreen',
  polls: 'PollsScreen',
  subscription: 'SubscriptionScreen',
  groups: 'GroupsScreen',
  support: 'SupportScreen',
  newsletter: 'NewsletterScreen',
};

export const MENU_LINKS = [
  { label: 'My Profile', Icon: Users, screen: 'ProfileScreen' },
  { label: 'Wings Premium', Icon: Crown, screen: 'SubscriptionScreen' },
  { label: 'Events', Icon: Calendar, screen: 'EventsScreen' },
  { label: 'My Appointments', Icon: CalendarClock, screen: 'MyAppointmentsScreen' },
  { label: 'Groups', Icon: Users, screen: 'GroupsScreen' },
  { label: 'Knowledge Base', Icon: BookOpen, screen: 'KnowledgeScreen' },
  { label: 'Podcasts', Icon: Headphones, screen: 'PodcastsScreen' },
  { label: 'Polls', Icon: BarChart3, screen: 'PollsScreen' },
  { label: 'Newsletter', Icon: Mail, screen: 'NewsletterScreen' },
  { label: 'Live Support', Icon: HelpCircle, screen: 'SupportScreen' },
  { label: 'Settings', Icon: Settings, screen: 'SettingsScreen' },
];

export const SAVED_ITEMS_LINK = {
  label: 'Saved items',
  Icon: Bookmark,
  screen: 'SavedItemsScreen',
};
