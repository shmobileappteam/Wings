import {
  Search,
  Menu,
  ImagePlus,
  PlaySquare,
  Calendar,
  BookOpen,
  ThumbsUp,
  MessageSquare,
  Repeat2,
  Send,
  Globe,
  Heart,
  PartyPopper,
  BarChart3,
  AtSign,
  ArrowLeft,
} from 'lucide-react-native';

/** Lucide icons — same outline style as bottom tabs */
export const FEED_ICONS = {
  topBar: {
    search: Search,
    menu: Menu,
  },
  quickActions: {
    photo: ImagePlus,
    video: PlaySquare,
    event: Calendar,
    article: BookOpen,
  },
  createPost: {
    photo: ImagePlus,
    video: PlaySquare,
    poll: BarChart3,
    event: Calendar,
    tag: AtSign,
    globe: Globe,
    back: ArrowLeft,
  },
  post: {
    globe: Globe,
    like: ThumbsUp,
    comment: MessageSquare,
    repost: Repeat2,
    send: Send,
    reactionLike: ThumbsUp,
    reactionHeart: Heart,
    reactionCelebrate: PartyPopper,
  },
};

export const FEED_ICON_SIZES = {
  search: 16,
  menu: 22,
  quickAction: 20,
  postAction: 18,
  globe: 12,
  reaction: 10,
  tool: 20,
};

/** Matches inactive bottom-tab icons */
export const FEED_ICON_STROKE = 1.8;
