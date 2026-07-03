import React from 'react';
import { View, StyleSheet } from 'react-native';
//-----
import { Typography } from '../../atomComponents';
import ExploreTile from './ExploreTile';
import { COLORS } from '../../globalStyle/Theme';
import Sizer from '../../helpers/Sizer';
import { exploreTiles } from '../../constants/mockData';
import { EXPLORE_ROUTES } from '../../constants/navigationRoutes';

const ExploreSection = ({ onNavigate }) => {
  return (
    <View style={styles.section}>
      <Typography
        fFamily="sourceSerifBold700"
        size={18}
        color={COLORS.primary}
        mB={12}
        style={styles.title}>
        Explore Wings
      </Typography>
      <View style={styles.grid}>
        {exploreTiles.map(tile => (
          <ExploreTile
            key={tile.id}
            tile={tile}
            onPress={() => {
              const screen = EXPLORE_ROUTES[tile.id];
              if (screen) {
                onNavigate(screen);
              }
            }}
          />
        ))}
      </View>
    </View>
  );
};

export default ExploreSection;

const styles = StyleSheet.create({
  section: {
    backgroundColor: COLORS.card,
    paddingHorizontal: Sizer.hSize(16),
    paddingTop: Sizer.vSize(12),
    paddingBottom: Sizer.vSize(4),
    marginBottom: Sizer.vSize(8),
  },
  title: {
    paddingHorizontal: 0,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
});
