import React from 'react';
import { View, ScrollView, Image, Pressable, StyleSheet } from 'react-native';
//-----
import { SafeAreaWrapper, Typography } from '../../../atomComponents';
import ScreenHeader from '../../../components/common/ScreenHeader';
import { COLORS, RADIUS } from '../../../globalStyle/Theme';
import Sizer from '../../../helpers/Sizer';
import { groups } from '../../../constants/mockData';

const GroupsScreen = ({ navigation }) => {
  return (
    <SafeAreaWrapper isPadding={false} bgColor={COLORS.muted}>
      <ScreenHeader title="Community Groups" onBack={() => navigation.goBack()} />
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        {groups.map(group => (
          <Pressable
            key={group.id}
            style={styles.card}
            onPress={() => navigation.navigate('GroupDetailScreen', { groupId: group.id })}>
            <Image source={group.cover} style={styles.thumb} resizeMode="cover" />
            <View style={styles.content}>
              <Typography fFamily="interSemiBold600" size={15}>
                {group.name}
              </Typography>
              <Typography size={12} color={COLORS.mutedForeground} mT={4}>
                {group.members.toLocaleString()} members · Private
              </Typography>
              <View style={styles.joinBtn}>
                <Typography size={12} fFamily="interSemiBold600" color={COLORS.primaryForeground}>
                  + Join
                </Typography>
              </View>
            </View>
          </Pressable>
        ))}
      </ScrollView>
    </SafeAreaWrapper>
  );
};

export default GroupsScreen;

const styles = StyleSheet.create({
  scroll: {
    padding: Sizer.hSize(12),
    paddingBottom: Sizer.vSize(24),
  },
  card: {
    flexDirection: 'row',
    gap: Sizer.hSize(12),
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.xl,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: Sizer.hSize(12),
    marginBottom: Sizer.vSize(12),
  },
  thumb: {
    width: Sizer.hSize(80),
    height: Sizer.hSize(80),
    borderRadius: RADIUS.lg,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
  },
  joinBtn: {
    alignSelf: 'flex-start',
    marginTop: Sizer.vSize(8),
    backgroundColor: COLORS.primary,
    borderRadius: RADIUS.full,
    paddingHorizontal: Sizer.hSize(16),
    paddingVertical: Sizer.vSize(6),
  },
});
