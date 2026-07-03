import React, { useState } from 'react';
import { View, ScrollView, TextInput, Pressable, StyleSheet } from 'react-native';
import { Search } from 'lucide-react-native';
//-----
import { SafeAreaWrapper, Typography } from '../../../atomComponents';
import ScreenHeader from '../../../components/common/ScreenHeader';
import FilterChips from '../../../components/common/FilterChips';
import { COLORS, RADIUS } from '../../../globalStyle/Theme';
import Sizer from '../../../helpers/Sizer';
import { knowledgeArticles, knowledgeFilters } from '../../../constants/mockData';

const KnowledgeScreen = ({ navigation }) => {
  const [activeFilter, setActiveFilter] = useState(knowledgeFilters[0]);
  const [query, setQuery] = useState('');

  const filtered = knowledgeArticles.filter(article => {
    const matchesFilter =
      activeFilter === 'All' || article.category === activeFilter;
    const matchesQuery =
      !query.trim() ||
      article.title.toLowerCase().includes(query.trim().toLowerCase());
    return matchesFilter && matchesQuery;
  });

  return (
    <SafeAreaWrapper isPadding={false} bgColor={COLORS.muted}>
      <ScreenHeader title="Knowledge Base" onBack={() => navigation.goBack()} />
      <View style={styles.searchSection}>
        <View style={styles.searchWrap}>
          <Search size={Sizer.hSize(16)} color={COLORS.mutedForeground} strokeWidth={2} />
          <TextInput
            placeholder="Search articles, guides, playbooks…"
            placeholderTextColor={COLORS.mutedForeground}
            value={query}
            onChangeText={setQuery}
            style={styles.searchInput}
          />
        </View>
      </View>
      <FilterChips
        filters={knowledgeFilters}
        active={activeFilter}
        onChange={setActiveFilter}
      />
      <ScrollView contentContainerStyle={styles.list} showsVerticalScrollIndicator={false}>
        {filtered.map(article => (
          <Pressable key={article.id} style={styles.card}>
            <Typography size={10} fFamily="interBold700" color={COLORS.primary}>
              {article.category.toUpperCase()}
            </Typography>
            <Typography fFamily="interSemiBold600" size={16} mT={8} LineHeight={22}>
              {article.title}
            </Typography>
            <Typography size={12} color={COLORS.mutedForeground} mT={8}>
              {article.read} read · Updated this week
            </Typography>
          </Pressable>
        ))}
      </ScrollView>
    </SafeAreaWrapper>
  );
};

export default KnowledgeScreen;

const styles = StyleSheet.create({
  searchSection: {
    backgroundColor: COLORS.card,
    paddingBottom: Sizer.vSize(4),
  },
  searchWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Sizer.hSize(8),
    backgroundColor: COLORS.muted,
    borderRadius: RADIUS.md,
    marginHorizontal: Sizer.hSize(16),
    marginTop: Sizer.vSize(12),
    marginBottom: Sizer.vSize(4),
    paddingHorizontal: Sizer.hSize(12),
    paddingVertical: Sizer.vSize(10),
  },
  searchInput: {
    flex: 1,
    fontSize: Sizer.fS(14),
    color: COLORS.foreground,
    padding: 0,
  },
  list: {
    padding: Sizer.hSize(12),
    paddingBottom: Sizer.vSize(24),
  },
  card: {
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.xl,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: Sizer.hSize(16),
    marginBottom: Sizer.vSize(8),
  },
});
