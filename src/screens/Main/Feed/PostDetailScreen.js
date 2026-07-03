import React from 'react';
import { View, ScrollView, Image, TextInput, Pressable, StyleSheet } from 'react-native';
//-----
import { SafeAreaWrapper, Typography, Flex } from '../../../atomComponents';
import ScreenHeader from '../../../components/common/ScreenHeader';
import { COLORS } from '../../../globalStyle/Theme';
import Sizer from '../../../helpers/Sizer';
import { posts, postComments } from '../../../constants/mockData';
import {
  FEED_ICONS,
  FEED_ICON_SIZES,
  FEED_ICON_STROKE,
} from '../../../constants/feedIcons';

const POST_ACTIONS = [
  { label: 'Like', iconKey: 'like' },
  { label: 'Comment', iconKey: 'comment' },
  { label: 'Repost', iconKey: 'repost' },
  { label: 'Send', iconKey: 'send' },
];

const PostDetailScreen = ({ route, navigation }) => {
  const postId = route.params?.postId;
  const post = posts.find(p => p.id === postId) ?? posts[0];

  return (
    <SafeAreaWrapper isPadding={false} bgColor={COLORS.card}>
      <ScreenHeader title="Post" onBack={() => navigation.goBack()} />
      <ScrollView showsVerticalScrollIndicator={false} style={styles.scroll}>
        <Flex direction="row" algItems="center" gap={12} extraStyle={styles.authorRow}>
          <Image source={post.author.avatar} style={styles.avatar} />
          <View>
            <Typography fFamily="interSemiBold600" size={14}>
              {post.author.name}
            </Typography>
            <Typography size={12} color={COLORS.mutedForeground}>
              {post.author.title}
            </Typography>
            <Typography size={12} color={COLORS.mutedForeground}>
              {post.time}
            </Typography>
          </View>
        </Flex>

        <Typography size={14} LineHeight={22} style={styles.body}>
          {post.text}
        </Typography>

        {!!post.image && (
          <Image source={post.image} style={styles.postImage} resizeMode="cover" />
        )}

        <Flex
          direction="row"
          jusContent="space-between"
          algItems="center"
          extraStyle={styles.stats}>
          <View style={styles.reactions}>
            <View style={styles.reactionIcons}>
              <ReactionBadge
                Icon={FEED_ICONS.post.reactionLike}
                style={styles.reactionLike}
              />
              <ReactionBadge
                Icon={FEED_ICONS.post.reactionHeart}
                style={styles.reactionHeart}
              />
              <ReactionBadge
                Icon={FEED_ICONS.post.reactionCelebrate}
                style={styles.reactionCelebrate}
              />
            </View>
            <Typography size={12} color={COLORS.mutedForeground}>
              {post.likes.toLocaleString()}
            </Typography>
          </View>
          <Typography size={12} color={COLORS.mutedForeground}>
            {post.comments} comments
          </Typography>
        </Flex>

        <View style={styles.actions}>
          {POST_ACTIONS.map(({ label, iconKey }) => {
            const Icon = FEED_ICONS.post[iconKey];
            return (
              <Pressable key={label} style={styles.actionBtn}>
                <Icon
                  size={Sizer.hSize(FEED_ICON_SIZES.postAction)}
                  color={COLORS.mutedForeground}
                  strokeWidth={FEED_ICON_STROKE}
                />
                <Typography
                  size={12}
                  fFamily="interMedium500"
                  color={COLORS.mutedForeground}>
                  {label}
                </Typography>
              </Pressable>
            );
          })}
        </View>

        <View style={styles.commentsSection}>
          <Typography fFamily="interSemiBold600" size={16} mB={12}>
            Comments
          </Typography>
          {postComments.map((comment, index) => (
            <Flex key={index} direction="row" gap={8} extraStyle={styles.commentRow}>
              <Image source={comment.user.avatar} style={styles.commentAvatar} />
              <View style={styles.commentBubble}>
                <Typography size={12} fFamily="interSemiBold600">
                  {comment.user.name}
                </Typography>
                <Typography size={14} mT={2}>
                  {comment.text}
                </Typography>
              </View>
            </Flex>
          ))}
        </View>
      </ScrollView>

      <View style={styles.commentInputWrap}>
        <TextInput
          placeholder="Add a comment…"
          placeholderTextColor={COLORS.mutedForeground}
          style={styles.commentInput}
        />
      </View>
    </SafeAreaWrapper>
  );
};

const ReactionBadge = ({ Icon, style }) => (
  <View style={[styles.reactionBadge, style]}>
    <Icon
      size={Sizer.hSize(FEED_ICON_SIZES.reaction)}
      color={COLORS.white100}
      strokeWidth={2.5}
    />
  </View>
);

export default PostDetailScreen;

const styles = StyleSheet.create({
  scroll: {
    flex: 1,
  },
  authorRow: {
    paddingHorizontal: Sizer.hSize(16),
    paddingTop: Sizer.vSize(16),
  },
  avatar: {
    width: Sizer.hSize(48),
    height: Sizer.hSize(48),
    borderRadius: Sizer.hSize(24),
  },
  body: {
    paddingHorizontal: Sizer.hSize(16),
    marginTop: Sizer.vSize(12),
  },
  postImage: {
    width: '100%',
    height: Sizer.vSize(220),
    marginTop: Sizer.vSize(12),
  },
  stats: {
    paddingHorizontal: Sizer.hSize(16),
    paddingVertical: Sizer.vSize(8),
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: COLORS.border,
  },
  reactions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Sizer.hSize(6),
  },
  reactionIcons: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  reactionBadge: {
    width: Sizer.hSize(18),
    height: Sizer.hSize(18),
    borderRadius: Sizer.hSize(9),
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    borderColor: COLORS.card,
  },
  reactionLike: {
    backgroundColor: COLORS.actionSky,
    zIndex: 3,
  },
  reactionHeart: {
    backgroundColor: COLORS.primary,
    marginLeft: -Sizer.hSize(6),
    zIndex: 2,
  },
  reactionCelebrate: {
    backgroundColor: COLORS.actionOrange,
    marginLeft: -Sizer.hSize(6),
    zIndex: 1,
  },
  actions: {
    flexDirection: 'row',
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: COLORS.border,
  },
  actionBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Sizer.hSize(6),
    paddingVertical: Sizer.vSize(12),
  },
  commentsSection: {
    padding: Sizer.hSize(16),
    paddingBottom: Sizer.vSize(24),
  },
  commentRow: {
    marginBottom: Sizer.vSize(12),
  },
  commentAvatar: {
    width: Sizer.hSize(36),
    height: Sizer.hSize(36),
    borderRadius: Sizer.hSize(18),
  },
  commentBubble: {
    flex: 1,
    backgroundColor: COLORS.muted,
    borderRadius: 16,
    borderTopLeftRadius: 4,
    paddingHorizontal: Sizer.hSize(12),
    paddingVertical: Sizer.vSize(8),
  },
  commentInputWrap: {
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: COLORS.border,
    padding: Sizer.hSize(12),
    backgroundColor: COLORS.card,
  },
  commentInput: {
    backgroundColor: COLORS.muted,
    borderRadius: 999,
    paddingHorizontal: Sizer.hSize(16),
    paddingVertical: Sizer.vSize(10),
    fontSize: Sizer.fS(14),
    color: COLORS.foreground,
  },
});
