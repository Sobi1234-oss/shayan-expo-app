import { SymbolView } from 'expo-symbols';
import { Pressable, StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { MaxContentWidth, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

const VISIBLE_COUNT = 4;

type ResearchItem = {
  key: string;
  label: string;
  title: string;
};

const RESEARCH_ITEMS: ResearchItem[] = [
  { key: 'model-town', label: 'Cooperative Housing Model', title: 'MODEL TOWN Lahore' },
  { key: 'islamabad', label: 'Sector Planning Model', title: 'ISLAMABAD' },
  { key: 'dha', label: 'Authority Development Model', title: 'DHA Pakistan' },
  { key: 'bahria-town', label: 'Private Sector Development Model', title: 'BAHRIA TOWN Pakistan' },
  { key: 'satellite-town', label: 'Municipal Planning Model', title: 'SATELLITE TOWN Rawalpindi' },
  { key: 'urban-growth', label: 'Urban Growth Model', title: 'Community Expansion Patterns' },
  { key: 'walled-city', label: 'Lahore & Historic Cities', title: 'HISTORIC WALLED CITY Model' },
  { key: 'rural-village', label: 'Punjab & Sindh Villages', title: 'RURAL VILLAGE SETTLEMENT Model' },
];

export function ResearchSeries() {
  const theme = useTheme();

  return (
    <View style={styles.section}>
      <View style={[styles.card, { backgroundColor: theme.backgroundElement }]}>
        <ThemedText type="smallBold" themeColor="accent" style={styles.eyebrow}>
          RESEARCH SERIES
        </ThemedText>

        <ThemedText type="title" themeColor="heading" style={styles.heading}>
          Housing Societies of Pakistan
        </ThemedText>

        <ThemedText themeColor="textSecondary" style={styles.paragraph}>
          Researching the planning models shaping Pakistan&apos;s modern residential communities.
        </ThemedText>

        <Pressable style={({ pressed }) => pressed && styles.pressed}>
          <ThemedText type="smallBold" themeColor="accent" style={styles.exploreLink}>
            Explore the Study &gt;&gt;&gt;
          </ThemedText>
        </Pressable>

        <View style={styles.grid}>
          {RESEARCH_ITEMS.slice(0, VISIBLE_COUNT).map((item) => (
            <View key={item.key} style={[styles.gridItem, { backgroundColor: theme.background }]}>
              <ThemedText type="small" themeColor="accent" style={styles.gridLabel}>
                {item.label}
              </ThemedText>
              <ThemedText
                type="smallBold"
                themeColor="heading"
                style={[styles.gridTitle, { borderColor: theme.heading }]}>
                {item.title}
              </ThemedText>
            </View>
          ))}
        </View>

        <Pressable style={({ pressed }) => [styles.exploreMore, pressed && styles.pressed]}>
          <ThemedText type="smallBold" themeColor="accent">
            Explore More
          </ThemedText>
          <SymbolView
            name={{ ios: 'chevron.down', android: 'expand_more', web: 'expand_more' }}
            size={16}
            tintColor={theme.accent}
          />
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    maxWidth: MaxContentWidth,
    alignSelf: 'center',
    width: '100%',
    paddingHorizontal: Spacing.four,
    paddingTop: Spacing.five,
  },
  card: {
    borderRadius: Spacing.four,
    padding: Spacing.three,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.1,
    shadowRadius: 16,
    elevation: 4,
  },
  eyebrow: {
    letterSpacing: 1,
    textTransform: 'uppercase',
  },
  heading: {
    fontSize: 26,
    lineHeight: 32,
    marginTop: Spacing.one,
  },
  paragraph: {
    marginTop: Spacing.two,
    lineHeight: 21,
  },
  exploreLink: {
    marginTop: Spacing.two,
    fontStyle: 'italic',
  },
  pressed: {
    opacity: 0.7,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: Spacing.two,
    marginTop: Spacing.four,
  },
  gridItem: {
    width: '48%',
    borderRadius: Spacing.two,
    padding: Spacing.two,
    gap: Spacing.half,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.06,
    shadowRadius: 6,
    elevation: 2,
  },
  gridLabel: {
    fontSize: 11,
    lineHeight: 14,
  },
  gridTitle: {
    fontSize: 13,
    lineHeight: 17,
    textDecorationLine: 'underline',
  },
  exploreMore: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'center',
    gap: Spacing.half,
    marginTop: Spacing.three,
  },
});
