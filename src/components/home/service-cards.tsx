import { AndroidSymbol, SFSymbol, SymbolView } from 'expo-symbols';
import { FlatList, StyleSheet, View, useWindowDimensions } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Fonts, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

type Service = {
  key: string;
  icon: { ios: SFSymbol; android: AndroidSymbol };
  title: string;
  description: string;
  buttonLabel: string;
};

const SERVICES: Service[] = [
  {
    key: 'web-portal',
    icon: { ios: 'globe', android: 'public' },
    title: 'Web Portal',
    description:
      'An academic portal providing structured access to verified real estate knowledge and analytical insight.',
    buttonLabel: 'ENTER WEB PORTAL',
  },
  {
    key: 'think-tank',
    icon: { ios: 'lightbulb', android: 'lightbulb' },
    title: 'Think Tank',
    description:
      'An independent think tank producing research driven analysis on land, cities, and real estate policy.',
    buttonLabel: 'EXPLORE THINK TANK',
  },
  {
    key: 'research-institute',
    icon: { ios: 'chart.bar', android: 'query_stats' },
    title: 'Research Institute',
    description:
      'A research institute conducting evidence based studies to support informed decision making in real estate.',
    buttonLabel: 'VISIT INSTITUTE',
  },
  {
    key: 'policy-hub',
    icon: { ios: 'building.columns', android: 'account_balance' },
    title: 'Policy & Governance Hub',
    description:
      'A policy platform examining legal and regulatory frameworks shaping real estate governance.',
    buttonLabel: 'START SEARCH',
  },
];

export function ServiceCards() {
  const theme = useTheme();
  const { width: windowWidth } = useWindowDimensions();
  const cardWidth = Math.min(240, windowWidth / 1.7);

  return (
    <FlatList
      data={SERVICES}
      keyExtractor={(item) => item.key}
      horizontal
      showsHorizontalScrollIndicator={false}
      snapToInterval={cardWidth + Spacing.three}
      decelerationRate="fast"
      contentContainerStyle={styles.listContent}
      ItemSeparatorComponent={() => <View style={{ width: Spacing.three }} />}
      renderItem={({ item }) => (
        <Card style={[styles.card, { width: cardWidth }]}>
          <View style={[styles.iconCircle, { borderColor: theme.accent }]}>
            <SymbolView
              name={{ ios: item.icon.ios, android: item.icon.android, web: item.icon.android }}
              size={26}
              tintColor={theme.accent}
            />
          </View>

          <ThemedText type="default" themeColor="heading" style={styles.cardTitle}>
            {item.title}
          </ThemedText>

          <ThemedText
            type="small"
            themeColor="textSecondary"
            style={styles.cardDescription}
            numberOfLines={3}
            ellipsizeMode="tail">
            {item.description}
          </ThemedText>

          <ThemedText type="smallBold" themeColor="heading" style={styles.exploreMore}>
            Explore More
          </ThemedText>

          <Button title={item.buttonLabel} variant="primary" style={styles.cardButton} />
        </Card>
      )}
    />
  );
}

const styles = StyleSheet.create({
  listContent: {
    paddingHorizontal: Spacing.four,
    paddingVertical: Spacing.two,
  },
  card: {
    height: 280,
  },
  iconCircle: {
    width: 56,
    height: 56,
    borderRadius: 28,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardTitle: {
    fontSize: 17,
    lineHeight: 22,
    fontFamily: Fonts.bold,
  },
  cardDescription: {
    flexGrow: 1,
    lineHeight: 19,
  },
  exploreMore: {
    fontSize: 13,
  },
  cardButton: {
    backgroundColor: '#12283F',
    borderRadius: 18,
    paddingVertical: Spacing.two,
    paddingHorizontal: Spacing.three,
    width: '100%',
  },
});
