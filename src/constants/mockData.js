import {
  user1,
  user2,
  user3,
  user4,
  postConference,
  postKeynote,
  postMentor,
} from '../assets/images';

export const me = {
  name: 'Jessica Carter',
  title: 'VP, Underwriting · Allstate',
  avatar: user2,
  location: 'Hartford, CT',
  followers: 4823,
  connections: 612,
};

export const people = [
  {
    id: '1',
    name: 'Aisha Robinson',
    title: 'Senior Claims Director · Liberty Mutual',
    avatar: user1,
    mutual: 23,
  },
  {
    id: '2',
    name: 'Mei Lin Tanaka',
    title: 'Risk Strategy Lead · AIG',
    avatar: user3,
    mutual: 11,
  },
  {
    id: '3',
    name: "Hannah O'Connor",
    title: 'Chief Broker · Marsh McLennan',
    avatar: user4,
    mutual: 47,
  },
  {
    id: '4',
    name: 'Priya Shah',
    title: 'Cyber Insurance Analyst · Chubb',
    avatar: user2,
    mutual: 8,
  },
];

export const posts = [
  {
    id: 'p1',
    author: people[0],
    time: '3h',
    text:
      'Thrilled to announce our women-in-leadership cohort hit 38% representation across underwriting — a record for the firm. Mentorship works. Sponsorship works harder. 💜',
    image: postConference,
    likes: 1284,
    comments: 96,
    reposts: 41,
  },
  {
    id: 'p2',
    author: people[2],
    time: '6h',
    text:
      'Just wrapped my keynote at WINGS Summit 2026 — "Rewriting Risk: How Women Are Reshaping Commercial Insurance." Slides in comments 👇',
    image: postKeynote,
    likes: 2410,
    comments: 184,
    reposts: 88,
  },
  {
    id: 'p3',
    author: people[1],
    time: '1d',
    text:
      'Coffee + career mapping with my mentee today. Watching someone find clarity in their next role is the best part of this work.',
    image: postMentor,
    likes: 612,
    comments: 34,
    reposts: 9,
  },
];

export const polls = [
  {
    id: 'po1',
    question: "What's the biggest barrier for women advancing in insurance?",
    options: [
      { label: 'Lack of sponsorship', votes: 412 },
      { label: 'Pay gap', votes: 289 },
      { label: 'Work-life balance', votes: 356 },
      { label: 'Limited mentorship', votes: 203 },
    ],
  },
];

export const feedItems = [
  ...posts.map(post => ({ type: 'post', id: post.id, post })),
  { type: 'poll', id: polls[0].id, poll: polls[0] },
  ...posts
    .slice()
    .reverse()
    .map(post => ({ type: 'post', id: `${post.id}-b`, post })),
];

export const groups = [
  { id: 'g1', name: 'Women in Underwriting', members: 12843, cover: postConference },
  { id: 'g2', name: 'Brokerage Leaders Network', members: 6021, cover: postKeynote },
  { id: 'g3', name: 'Cyber & Emerging Risk', members: 3987, cover: postMentor },
  { id: 'g4', name: 'Returning to Insurance', members: 2104, cover: postConference },
];

export const reels = [
  {
    id: 'r1',
    author: people[0],
    caption: '60 sec on negotiating your first VP offer 💼',
    likes: 12400,
    comments: 284,
    image: postKeynote,
  },
  {
    id: 'r2',
    author: people[2],
    caption: 'What I wish I knew before becoming a broker',
    likes: 8920,
    comments: 156,
    image: postMentor,
  },
  {
    id: 'r3',
    author: people[1],
    caption: 'Cyber insurance in 90 seconds',
    likes: 5600,
    comments: 98,
    image: postConference,
  },
];

export const notifications = [
  {
    id: 'n1',
    name: 'Aisha Robinson',
    message: 'commented on your post',
    time: '5m',
    avatar: user1,
    unread: true,
  },
  {
    id: 'n2',
    name: "Hannah O'Connor",
    message: 'accepted your invitation',
    time: '1h',
    avatar: user4,
    unread: true,
  },
  {
    id: 'n3',
    name: 'Your mentorship session',
    message: 'starts in 30 min',
    time: '30m',
    avatar: user3,
    unread: true,
  },
  {
    id: 'n4',
    name: 'WINGS Summit 2026',
    message: '— RSVP closes tomorrow',
    time: '2h',
    avatar: user2,
    unread: true,
  },
  {
    id: 'n5',
    name: 'Mei Lin Tanaka',
    message: 'mentioned you in Cyber Risk group',
    time: '1d',
    avatar: user3,
    unread: true,
  },
];

export const chats = [
  {
    id: 'c1',
    person: people[0],
    last: 'Sounds great — Tuesday at 2pm works!',
    time: '2m',
    unread: 2,
  },
  {
    id: 'c2',
    person: people[2],
    last: 'I shared the deck in the group 📊',
    time: '1h',
    unread: 0,
  },
  {
    id: 'c3',
    person: people[1],
    last: 'Let me intro you to our SVP of Risk',
    time: '3h',
    unread: 1,
  },
  {
    id: 'c4',
    person: people[3],
    last: 'Loved your post on cyber liability!',
    time: 'Yesterday',
    unread: 0,
  },
];

export const exploreTiles = [
  { id: 'events', label: 'Events', icon: '📅', color: 'primary' },
  { id: 'mentoring', label: 'Mentoring', icon: '🎓', color: 'accentGold' },
  { id: 'knowledge', label: 'Knowledge', icon: '📖', color: 'actionEmerald' },
  { id: 'podcasts', label: 'Podcasts', icon: '🎧', color: 'rose' },
  { id: 'polls', label: 'Polls', icon: '📊', color: 'actionSky' },
  { id: 'subscription', label: 'Subscription', icon: '👑', color: 'accentGold' },
  { id: 'groups', label: 'Groups', icon: '💼', color: 'primary' },
  { id: 'support', label: 'Live Support', icon: '❓', color: 'actionOrange' },
  { id: 'newsletter', label: 'Newsletter', icon: '✉', color: 'violet' },
];

export const notificationFilters = ['All', 'My posts', 'Mentions'];

export const savedItems = [
  {
    id: 'save1',
    postId: 'p1',
    title:
      'Thrilled to announce our women-in-leadership cohort hit 38% representation across underwriting...',
    meta: 'Post · Saved 2d ago',
    avatar: user1,
  },
  {
    id: 'save2',
    title: 'Negotiating Your Producer Contract: A 2026 Playbook',
    meta: 'Article · Saved 1w ago',
    avatar: user2,
  },
  {
    id: 'save3',
    postId: 'p2',
    title: 'Just wrapped the WINGS keynote — the energy in this room was unmatched.',
    meta: 'Post · Saved 3w ago',
    avatar: user4,
  },
];

export const events = [
  {
    id: 'e1',
    title: 'WINGS Summit 2026: Women in Insurance',
    date: 'Mar 18',
    city: 'Chicago, IL',
    attendees: 842,
    type: 'Physical',
    image: postConference,
  },
  {
    id: 'e2',
    title: 'Mentorship Circle: Claims Leadership',
    date: 'Mar 22',
    city: 'Virtual',
    attendees: 312,
    type: 'Virtual',
    image: postMentor,
  },
  {
    id: 'e3',
    title: 'Risk & Reinsurance Roundtable',
    date: 'Apr 04',
    city: 'New York, NY',
    attendees: 198,
    type: 'Physical',
    image: postKeynote,
  },
];

export const knowledgeArticles = [
  {
    id: 'k1',
    title: 'Negotiating Your Producer Contract: A 2026 Playbook',
    category: 'Career',
    read: '8 min',
  },
  {
    id: 'k2',
    title: 'Cyber Insurance Underwriting Fundamentals',
    category: 'Technical',
    read: '12 min',
  },
  {
    id: 'k3',
    title: 'Building Your Personal Brand on Wings',
    category: 'Community',
    read: '5 min',
  },
  {
    id: 'k4',
    title: 'ESG & Climate Risk for Commercial Lines',
    category: 'Industry',
    read: '10 min',
  },
  {
    id: 'k5',
    title: 'Returning to Insurance After a Career Break',
    category: 'Career',
    read: '7 min',
  },
];

export const podcasts = [
  {
    id: 'pod1',
    title: 'Rewriting Risk',
    episode: 'Ep 42 · Women Reshaping Reinsurance',
    host: people[2],
    duration: '38 min',
    image: postKeynote,
  },
  {
    id: 'pod2',
    title: 'Claims Confidential',
    episode: 'Ep 17 · The Future of Auto Claims',
    host: people[0],
    duration: '44 min',
    image: postMentor,
  },
  {
    id: 'pod3',
    title: 'Broker Bold',
    episode: 'Ep 9 · Winning Mid-Market Accounts',
    host: people[3],
    duration: '29 min',
    image: postConference,
  },
];

export const profileAbout =
  'VP of Underwriting at Allstate with 12+ years building inclusive risk teams. Co-founder of the WINGS mentorship circle. Passionate about closing the gender gap in commercial insurance.';

export const experience = [
  { role: 'VP, Underwriting', company: 'Allstate · 2021 – Present' },
  { role: 'Senior Underwriter', company: 'Liberty Mutual · 2016 – 2021' },
  { role: 'Underwriting Analyst', company: 'Chubb · 2013 – 2016' },
];

export const skills = [
  'Commercial Underwriting',
  'Risk Modeling',
  'Mentorship',
  'P&C',
  'Reinsurance',
  'Cyber Risk',
  'Leadership',
];

export const postComments = [
  { user: people[0], text: 'This is so well said!' },
  { user: people[2], text: 'Sharing with my team 💜' },
  { user: people[1], text: 'Could not agree more — sponsorship > mentorship.' },
];

export const chatThreads = {
  c1: [
    { me: false, text: "Hey Jessica! Loved your panel last week 🎉" },
    { me: true, text: 'Thank you Aisha! Means a lot coming from you.' },
    { me: false, text: 'Are you free Tuesday to discuss the underwriting cohort?' },
    { me: true, text: 'Tuesday 2pm works perfectly.' },
    { me: false, text: 'Sounds great — Tuesday at 2pm works!' },
  ],
};

export const subscriptionPlans = [
  {
    name: 'Free',
    price: '$0',
    per: 'forever',
    features: ['Community feed', 'Public groups', '3 mentor messages/mo'],
    cta: 'Current plan',
    primary: false,
  },
  {
    name: 'Premium',
    price: '$19',
    per: '/mo',
    features: [
      'Unlimited mentor matching',
      'Premium events & podcasts',
      'Profile insights',
      'Priority support',
    ],
    cta: 'Start 7-day trial',
    primary: true,
    badge: 'Most popular',
  },
  {
    name: 'Premium+',
    price: '$39',
    per: '/mo',
    features: [
      'Everything in Premium',
      '1:1 executive coaching',
      'Career concierge',
      'Verified leader badge',
    ],
    cta: 'Upgrade',
    primary: false,
  },
];

export const newsletters = [
  { name: 'Claims Brief', detail: 'Weekly · 12k subs' },
  { name: 'Broker Edge', detail: 'Bi-weekly · 8k subs' },
  { name: 'Cyber Risk Roundup', detail: 'Monthly · 5k subs' },
  { name: 'Leadership Letters', detail: 'Weekly · 18k subs' },
];

export const mentoringSessions = [
  { day: 'Tue Mar 24', time: '2:00 PM', mentor: people[0], topic: 'Career mapping' },
  {
    day: 'Thu Mar 26',
    time: '11:00 AM',
    mentor: people[2],
    topic: 'Salary negotiation',
  },
];

export const eventFilters = ['All', 'This week', 'Virtual', 'In-person', 'Saved'];
export const knowledgeFilters = ['All', 'Career', 'Technical', 'Industry', 'Community', 'Leadership'];

export const settingsSections = [
  {
    heading: 'Account',
    items: ['Sign in & security', 'Email addresses', 'Phone numbers', 'Linked accounts (LinkedIn, Apple)'],
  },
  {
    heading: 'Privacy',
    items: ['Profile visibility', 'Who can message you', 'Search engine indexing', 'Block & restrict'],
  },
  {
    heading: 'Communications',
    items: ['Push notifications', 'Email notifications', 'SMS', 'Newsletter preferences'],
  },
  {
    heading: 'Subscription',
    items: ['Manage plan', 'Payment methods', 'Billing history', 'Cancel subscription'],
  },
];

export const scheduleDays = [22, 23, 24, 25, 26, 27, 28];
export const scheduleSlots = ['9:00 AM', '10:30 AM', '12:00 PM', '2:00 PM', '3:30 PM', '5:00 PM'];

export const myAppointments = [
  {
    id: 'a1',
    eventId: 'e1',
    title: 'WINGS Summit 2026: Women in Insurance',
    date: 'Mar 24, 2026',
    time: '2:00 PM',
    city: 'Chicago, IL',
    type: 'Physical',
    status: 'Confirmed',
    image: postConference,
  },
  {
    id: 'a2',
    eventId: 'e2',
    title: 'Mentorship Circle: Claims Leadership',
    date: 'Mar 26, 2026',
    time: '11:00 AM',
    city: 'Virtual',
    type: 'Virtual',
    status: 'Confirmed',
    image: postMentor,
  },
  {
    id: 'a3',
    eventId: 'e3',
    title: 'Risk & Reinsurance Roundtable',
    date: 'Apr 04, 2026',
    time: '10:30 AM',
    city: 'New York, NY',
    type: 'Physical',
    status: 'Upcoming',
    image: postKeynote,
  },
];
