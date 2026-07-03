import React, { useState } from 'react';
import { View, Image, TextInput, Pressable, StyleSheet } from 'react-native';
//-----
import { SafeAreaWrapper, Typography } from '../../../atomComponents';
import { COLORS, RADIUS } from '../../../globalStyle/Theme';
import Sizer from '../../../helpers/Sizer';
import { me } from '../../../constants/mockData';
import {
  FEED_ICONS,
  FEED_ICON_SIZES,
  FEED_ICON_STROKE,
} from '../../../constants/feedIcons';

const TOOLS = [
  { label: 'Photo', iconKey: 'photo', color: COLORS.actionSky },
  { label: 'Video', iconKey: 'video', color: COLORS.actionEmerald },
  { label: 'Poll', iconKey: 'poll', color: COLORS.actionSky },
  { label: 'Event', iconKey: 'event', color: COLORS.actionOrange },
  { label: 'Tag', iconKey: 'tag', color: COLORS.primary },
];

const CreatePostScreen = ({ navigation }) => {
  const [text, setText] = useState('');
  const BackIcon = FEED_ICONS.createPost.back;
  const GlobeIcon = FEED_ICONS.createPost.globe;

  return (
    <SafeAreaWrapper isPadding={false} bgColor={COLORS.card}>
      <View style={styles.header}>
        <Pressable onPress={() => navigation.goBack()} hitSlop={8}>
          <BackIcon
            size={Sizer.hSize(22)}
            color={COLORS.foreground}
            strokeWidth={FEED_ICON_STROKE}
          />
        </Pressable>
        <Pressable style={styles.postBtn} onPress={() => navigation.goBack()}>
          <Typography size={14} fFamily="interSemiBold600" color={COLORS.primaryForeground}>
            Post
          </Typography>
        </Pressable>
      </View>

      <View style={styles.authorRow}>
        <Image source={me.avatar} style={styles.avatar} />
        <View>
          <Typography fFamily="interSemiBold600" size={14}>
            {me.name}
          </Typography>
          <Pressable style={styles.audienceBtn}>
            <GlobeIcon
              size={Sizer.hSize(12)}
              color={COLORS.mutedForeground}
              strokeWidth={FEED_ICON_STROKE}
            />
            <Typography size={12} color={COLORS.mutedForeground}>
              Anyone
            </Typography>
          </Pressable>
        </View>
      </View>

      <TextInput
        autoFocus
        multiline
        placeholder="What do you want to talk about?"
        placeholderTextColor={COLORS.mutedForeground}
        value={text}
        onChangeText={setText}
        style={styles.input}
      />

      <View style={styles.tools}>
        {TOOLS.map(tool => {
          const Icon = FEED_ICONS.createPost[tool.iconKey];
          return (
            <Pressable key={tool.label} style={styles.tool}>
              <Icon
                size={Sizer.hSize(FEED_ICON_SIZES.tool)}
                color={tool.color}
                strokeWidth={FEED_ICON_STROKE}
              />
              <Typography size={12} color={COLORS.mutedForeground}>
                {tool.label}
              </Typography>
            </Pressable>
          );
        })}
      </View>
    </SafeAreaWrapper>
  );
};

export default CreatePostScreen;

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Sizer.hSize(16),
    paddingVertical: Sizer.vSize(12),
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: COLORS.border,
  },
  postBtn: {
    backgroundColor: COLORS.primary,
    borderRadius: RADIUS.full,
    paddingHorizontal: Sizer.hSize(16),
    paddingVertical: Sizer.vSize(8),
  },
  authorRow: {
    flexDirection: 'row',
    gap: Sizer.hSize(12),
    paddingHorizontal: Sizer.hSize(16),
    paddingTop: Sizer.vSize(16),
  },
  avatar: {
    width: Sizer.hSize(44),
    height: Sizer.hSize(44),
    borderRadius: Sizer.hSize(22),
  },
  audienceBtn: {
    marginTop: Sizer.vSize(4),
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.full,
    paddingHorizontal: Sizer.hSize(12),
    paddingVertical: Sizer.vSize(4),
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: Sizer.hSize(4),
  },
  input: {
    flex: 1,
    fontSize: Sizer.fS(16),
    color: COLORS.foreground,
    paddingHorizontal: Sizer.hSize(16),
    paddingVertical: Sizer.vSize(16),
    textAlignVertical: 'top',
  },
  tools: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: COLORS.border,
    paddingVertical: Sizer.vSize(12),
    paddingHorizontal: Sizer.hSize(16),
  },
  tool: {
    alignItems: 'center',
    gap: Sizer.vSize(4),
  },
});
