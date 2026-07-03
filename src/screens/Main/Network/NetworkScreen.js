import React from 'react';
import { View, ScrollView, Pressable, StyleSheet } from 'react-native';
import { Users, UserPlus } from 'lucide-react-native';
//-----
import { SafeAreaWrapper, Typography, Flex } from '../../../atomComponents';
import {
  TopBar,
  StatTile,
  InvitationRow,
  GroupCard,
  PeopleCard,
} from '../../../components';
import { COLORS } from '../../../globalStyle/Theme';
import Sizer from '../../../helpers/Sizer';
import { people, groups, me } from '../../../constants/mockData';
import useRootNavigation from '../../../hooks/useRootNavigation';

const suggestedPeople = people.concat(people).slice(0, 6);

const NetworkScreen = () => {
  const rootNav = useRootNavigation();

  return (
    <SafeAreaWrapper isPadding={false} bgColor={COLORS.muted} edges={['top']}>
      <View style={styles.container}>
        <TopBar
          onAvatarPress={() => rootNav.navigate('ProfileScreen')}
          onMenuPress={() => rootNav.navigate('MenuScreen')}
        />
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
          <View style={[styles.section, styles.sectionCompact]}>
            <Typography size={16} fFamily="interSemiBold600" mB={12}>
              Manage my network
            </Typography>
            <Flex direction="row" gap={8}>
              <StatTile
                Icon={Users}
                label="Connections"
                value={String(me.connections)}
              />
              <StatTile Icon={UserPlus} label="Following" value="183" />
            </Flex>
          </View>

          <View style={styles.section}>
            <Typography size={16} fFamily="interSemiBold600" mB={12}>
              Invitations{' '}
              <Typography size={14} color={COLORS.mutedForeground}>
                (4)
              </Typography>
            </Typography>
            {people.map(person => (
              <InvitationRow key={person.id} person={person} />
            ))}
          </View>

          <View style={styles.section}>
            <Flex direction="row" jusContent="space-between" algItems="center" mB={12}>
              <Typography size={16} fFamily="interSemiBold600">
                Groups for you
              </Typography>
              <Pressable onPress={() => rootNav.navigate('GroupsScreen')}>
                <Typography size={14} fFamily="interSemiBold600" color={COLORS.primary}>
                  See all
                </Typography>
              </Pressable>
            </Flex>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.groupsScroll}>
              {groups.map(group => (
                <GroupCard
                  key={group.id}
                  group={group}
                  onPress={() =>
                    rootNav.navigate('GroupDetailScreen', { groupId: group.id })
                  }
                />
              ))}
            </ScrollView>
          </View>

          <View style={styles.section}>
            <Typography size={16} fFamily="interSemiBold600" mB={12}>
              People you may know
            </Typography>
            <View style={styles.peopleGrid}>
              {suggestedPeople.map((person, index) => (
                <PeopleCard key={`${person.id}-${index}`} person={person} />
              ))}
            </View>
          </View>
        </ScrollView>
      </View>
    </SafeAreaWrapper>
  );
};

export default NetworkScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'rgba(245, 244, 246, 0.5)',
  },
  scroll: {
    paddingBottom: 0,
    gap: 8,
  },
  section: {
    backgroundColor: COLORS.card,
    paddingHorizontal: Sizer.hSize(16),
    paddingVertical: Sizer.vSize(16),
  },
  sectionCompact: {
    paddingVertical: Sizer.vSize(12),
  },
  groupsScroll: {
    paddingRight: Sizer.hSize(16),
  },
  peopleGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Sizer.hSize(12),
  },
});
