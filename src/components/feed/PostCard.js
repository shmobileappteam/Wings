import React from 'react';
import { View, Image, Pressable, StyleSheet } from 'react-native';
//-----
import { Typography } from '../../atomComponents';
import { COLORS } from '../../globalStyle/Theme';
import {
  FEED_ICONS,
  FEED_ICON_SIZES,
  FEED_ICON_STROKE,
} from '../../constants/feedIcons';

/** Reaction badge colors from home post screenshots */
const REACTION_COLORS = {
  like: '#EAB308',
  heart: COLORS.primary,
  celebrate: '#EA580C',
};

const PostCard = ({ post, onCommentPress, onPress }) => {
  const GlobeIcon = FEED_ICONS.post.globe;

  return (
    <Pressable style={styles.card} onPress={onPress}>
      {/* Header — Follow aligned with name (top) */}
      <View style={styles.header}>
        <Image source={post.author.avatar} style={styles.avatar} />
        <View style={styles.authorInfo}>
          <Typography
            size={14}
            fFamily="interSemiBold600"
            color={COLORS.foreground}
            numberOfLines={1}>
            {post.author.name}
          </Typography>
          <Typography size={12} color={COLORS.mutedForeground} numberOfLines={1}>
            {post.author.title}
          </Typography>
          <View style={styles.metaRow}>
            <Typography size={12} color={COLORS.mutedForeground}>
              {post.time} ·{' '}
            </Typography>
            <GlobeIcon
              size={12}
              color={COLORS.mutedForeground}
              strokeWidth={FEED_ICON_STROKE}
            />
          </View>
        </View>
        <Pressable
          hitSlop={10}
          onPress={e => e?.stopPropagation?.()}
          style={({ pressed }) => pressed && styles.pressed}>
          <Typography size={14} fFamily="interSemiBold600" color={COLORS.primary}>
            + Follow
          </Typography>
        </Pressable>
      </View>

      {/* Body — inset left/right like screenshots; image stays full-bleed */}
      <View style={styles.bodyWrap}>
        <Typography size={14} color={COLORS.foreground} LineHeight={21}>
          {post.text}
        </Typography>
      </View>

      {/* Full-width media */}
      {!!post.image && (
        <Image source={post.image} style={styles.postImage} resizeMode="cover" />
      )}

      {/* Stats — divider above */}
      <View style={styles.stats}>
        <View style={styles.reactions}>
          <View style={styles.reactionIcons}>
            <ReactionBadge
              Icon={FEED_ICONS.post.reactionLike}
              backgroundColor={REACTION_COLORS.like}
              style={styles.reactionFirst}
            />
            <ReactionBadge
              Icon={FEED_ICONS.post.reactionHeart}
              backgroundColor={REACTION_COLORS.heart}
              style={styles.reactionOverlap}
            />
            <ReactionBadge
              Icon={FEED_ICONS.post.reactionCelebrate}
              backgroundColor={REACTION_COLORS.celebrate}
              style={styles.reactionOverlap}
            />
          </View>
          <Typography size={12} color={COLORS.mutedForeground}>
            {post.likes.toLocaleString()}
          </Typography>
        </View>
        <Typography size={12} color={COLORS.mutedForeground}>
          {post.comments} comments · {post.reposts} reposts
        </Typography>
      </View>

      {/* Actions — divider above */}
      <View style={styles.actions}>
        <PostAction label="Like" iconKey="like" />
        <PostAction
          label="Comment"
          iconKey="comment"
          onPress={e => {
            e?.stopPropagation?.();
            onCommentPress?.();
          }}
        />
        <PostAction label="Repost" iconKey="repost" />
        <PostAction label="Send" iconKey="send" />
      </View>
    </Pressable>
  );
};

const ReactionBadge = ({ Icon, backgroundColor, style }) => (
  <View style={[styles.reactionBadge, { backgroundColor }, style]}>
    <Icon size={10} color={COLORS.white100} strokeWidth={2.5} fill={COLORS.white100} />
  </View>
);

const PostAction = ({ label, iconKey, onPress }) => {
  const Icon = FEED_ICONS.post[iconKey];
  return (
    <Pressable
      style={({ pressed }) => [styles.actionBtn, pressed && styles.actionPressed]}
      onPress={onPress}>
      <Icon
        size={FEED_ICON_SIZES.postAction}
        color={COLORS.mutedForeground}
        strokeWidth={FEED_ICON_STROKE}
      />
      <Typography size={12} fFamily="interMedium500" color={COLORS.mutedForeground}>
        {label}
      </Typography>
    </Pressable>
  );
};

export default PostCard;

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.card,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingHorizontal: 16,
    paddingTop: 16,
    gap: 12,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
  },
  authorInfo: {
    flex: 1,
    minWidth: 0,
    paddingTop: 1,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 2,
  },
  pressed: {
    opacity: 0.7,
  },
  bodyWrap: {
    paddingHorizontal: 16,
    marginTop: 12,
  },
  postImage: {
    width: '100%',
    height: 220,
    marginTop: 12,
    backgroundColor: COLORS.muted,
  },
  stats: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: COLORS.border,
  },
  reactions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  reactionIcons: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  reactionBadge: {
    width: 18,
    height: 18,
    borderRadius: 9,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    borderColor: COLORS.card,
  },
  reactionFirst: {
    zIndex: 3,
  },
  reactionOverlap: {
    marginLeft: -6,
  },
  actions: {
    flexDirection: 'row',
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: COLORS.border,
  },
  actionBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 12,
  },
  actionPressed: {
    backgroundColor: COLORS.muted,
  },
});
