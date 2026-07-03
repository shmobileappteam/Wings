import React from 'react';
import { View, ScrollView, Image, Pressable, StyleSheet } from 'react-native';
//-----
import { SafeAreaWrapper, Typography } from '../../../atomComponents';
import ScreenHeader from '../../../components/common/ScreenHeader';
import { COLORS, RADIUS } from '../../../globalStyle/Theme';
import Sizer from '../../../helpers/Sizer';
import { groups, posts } from '../../../constants/mockData';

const GroupDetailScreen = ({ route, navigation }) => {
  const groupId = route.params?.groupId;
  const group = groups.find(g => g.id === groupId) ?? groups[0];

  return (
    <SafeAreaWrapper isPadding={false} bgColor={COLORS.muted}>
      <ScreenHeader title={group.name} onBack={() => navigation.goBack()} />
      <ScrollView showsVerticalScrollIndicator={false}>
        <Image source={group.cover} style={styles.cover} resizeMode="cover" />
        <View style={styles.header}>
          <Typography fFamily="sourceSerifBold700" size={20}>
            {group.name}
          </Typography>
          <Typography size={14} color={COLORS.mutedForeground} mT={4}>
            {group.members.toLocaleString()} members · Private group
          </Typography>
          <Pressable style={styles.joinBtn}>
            <Typography size={14} fFamily="interSemiBold600" color={COLORS.primaryForeground}>
              Join group
            </Typography>
          </Pressable>
        </View>

        <View style={styles.section}>
          <Typography fFamily="interSemiBold600" size={16} mB={12}>
            About
          </Typography>
          <Typography size={14} color={COLORS.mutedForeground} LineHeight={22}>
            A community for women leaders in insurance to share insights, opportunities, and
            mentorship.
          </Typography>
        </View>

        <View style={styles.section}>
          <Typography fFamily="interSemiBold600" size={16} mB={12}>
            Recent posts
          </Typography>
          {posts.slice(0, 2).map(post => (
            <Pressable
              key={post.id}
              style={styles.postItem}
              onPress={() =>
                navigation.navigate('PostDetailScreen', { postId: post.id })
              }>
              <Typography size={14} numberOfLines={3}>
                {post.text}
              </Typography>
              <Typography size={12} color={COLORS.mutedForeground} mT={4}>
                {post.likes.toLocaleString()} likes · {post.comments} comments
              </Typography>
            </Pressable>
          ))}
        </View>
      </ScrollView>
    </SafeAreaWrapper>
  );
};

export default GroupDetailScreen;

const styles = StyleSheet.create({
  cover: {
    width: '100%',
    height: Sizer.vSize(160),
  },
  header: {
    backgroundColor: COLORS.card,
    padding: Sizer.hSize(16),
  },
  joinBtn: {
    marginTop: Sizer.vSize(12),
    backgroundColor: COLORS.primary,
    borderRadius: RADIUS.full,
    paddingVertical: Sizer.vSize(10),
    alignItems: 'center',
  },
  section: {
    backgroundColor: COLORS.card,
    marginTop: Sizer.vSize(8),
    padding: Sizer.hSize(16),
    marginBottom: Sizer.vSize(16),
  },
  postItem: {
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.lg,
    padding: Sizer.hSize(12),
    marginBottom: Sizer.vSize(8),
  },
});
