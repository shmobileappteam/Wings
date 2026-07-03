import React from 'react';
import { View, ScrollView, Image, Pressable, StyleSheet } from 'react-native';
import { Bookmark, ChevronRight } from 'lucide-react-native';
//-----
import { SafeAreaWrapper, Typography } from '../../../atomComponents';
import ScreenHeader from '../../../components/common/ScreenHeader';
import { COLORS, RADIUS } from '../../../globalStyle/Theme';
import Sizer from '../../../helpers/Sizer';
import { savedItems } from '../../../constants/mockData';

const SavedItemsScreen = ({ navigation }) => {
  return (
    <SafeAreaWrapper isPadding={false} bgColor={COLORS.muted}>
      <ScreenHeader title="Saved items" onBack={() => navigation.goBack()} />
      <ScrollView contentContainerStyle={styles.content}>
        {savedItems.length === 0 ? (
          <View style={styles.empty}>
            <Bookmark size={Sizer.hSize(32)} color={COLORS.mutedForeground} strokeWidth={1.8} />
            <Typography fFamily="sourceSerifBold700" size={18} mT={12}>
              Nothing saved yet
            </Typography>
            <Typography size={14} color={COLORS.mutedForeground} mT={8} textAlign="center">
              Bookmark posts and articles to find them here later.
            </Typography>
          </View>
        ) : (
          savedItems.map(item => (
            <Pressable
              key={item.id}
              style={styles.row}
              onPress={() => {
                if (item.postId) {
                  navigation.navigate('PostDetailScreen', { postId: item.postId });
                }
              }}>
              <Image source={item.avatar} style={styles.avatar} />
              <View style={styles.info}>
                <Typography size={14} fFamily="interSemiBold600" numberOfLines={2}>
                  {item.title}
                </Typography>
                <Typography size={12} color={COLORS.mutedForeground} mT={4}>
                  {item.meta}
                </Typography>
              </View>
              <ChevronRight size={Sizer.hSize(16)} color={COLORS.mutedForeground} strokeWidth={2} />
            </Pressable>
          ))
        )}
      </ScrollView>
    </SafeAreaWrapper>
  );
};

export default SavedItemsScreen;

const styles = StyleSheet.create({
  content: {
    paddingBottom: Sizer.vSize(24),
  },
  empty: {
    alignItems: 'center',
    paddingHorizontal: Sizer.hSize(32),
    paddingTop: Sizer.vSize(64),
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Sizer.hSize(12),
    backgroundColor: COLORS.card,
    paddingHorizontal: Sizer.hSize(16),
    paddingVertical: Sizer.vSize(14),
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: COLORS.border,
  },
  avatar: {
    width: Sizer.hSize(44),
    height: Sizer.hSize(44),
    borderRadius: Sizer.hSize(22),
  },
  info: {
    flex: 1,
  },
});
