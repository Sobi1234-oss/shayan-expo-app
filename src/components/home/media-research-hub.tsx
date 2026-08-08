import { Image } from 'expo-image';
import { SymbolView } from 'expo-symbols';
import { Pressable, StyleProp, StyleSheet, View, ViewStyle } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { Fonts, MaxContentWidth, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

const NAVY = '#12283F';

type MediaItem = {
  key: string;
  source: number;
  ratio: number;
  title: string;
  description: string;
};

const HERO: MediaItem = {
  key: 'newsroom',
  source: require('@/assets/images/news_records/pic1.png'),
  ratio: 457 / 593,
  title: 'Newsroom',
  description: 'Digital real estate news, verified updates, and continuous market coverage.',
};

const MEDIA_ITEMS: MediaItem[] = [
  {
    key: 'research-reports',
    source: require('@/assets/images/news_records/pic2.png'),
    ratio: 408 / 171,
    title: 'Research Reports',
    description: 'Evidence based studies, surveys, and analytical market research.',
  },
  {
    key: 'tv-documentaries',
    source: require('@/assets/images/news_records/pic3.png'),
    ratio: 407 / 167,
    title: 'TV & Documentaries',
    description: 'Original programmes, visual analysis, and documentary features.',
  },
  {
    key: 'podcast',
    source: require('@/assets/images/news_records/pic4.png'),
    ratio: 393 / 162,
    title: 'Podcast',
    description: 'Expert led discussions, interviews, and policy oriented conversations.',
  },
  {
    key: 'education-series',
    source: require('@/assets/images/news_records/pic5.png'),
    ratio: 401 / 161,
    title: 'Real Estate Education Series',
    description: 'Structured learning on real estate fundamentals, strategy, and professional practice.',
  },
];

function ExploreButton({ style }: { style?: StyleProp<ViewStyle> }) {
  return (
    <Pressable style={({ pressed }) => [styles.exploreButton, pressed && styles.pressed, style]}>
      <ThemedText type="smallBold" style={styles.exploreButtonText}>
        EXPLORE
      </ThemedText>
      <SymbolView
        name={{ ios: 'arrow.right', android: 'arrow_forward', web: 'arrow_forward' }}
        size={14}
        tintColor="#FFFFFF"
      />
    </Pressable>
  );
}

export function MediaResearchHub() {
  const theme = useTheme();

  return (
    <View style={styles.section}>
      <ThemedText type="subtitle" themeColor="heading" style={styles.heading}>
        Media & Research Hub
      </ThemedText>
      <View style={[styles.divider, { backgroundColor: theme.accent }]} />

      <View style={[styles.heroShadow, { backgroundColor: theme.backgroundElement }]}>
        <View style={styles.heroClip}>
          <Image
            source={HERO.source}
            style={{ width: '100%', aspectRatio: HERO.ratio }}
            contentFit="cover"
          />
          <View style={styles.heroOverlay}>
            <ThemedText type="subtitle" style={styles.heroTitle}>
              {HERO.title}
            </ThemedText>
            <ThemedText style={styles.heroDescription}>{HERO.description}</ThemedText>
            <ExploreButton style={styles.heroButton} />
          </View>
        </View>
      </View>

      <View style={styles.cardList}>
        {MEDIA_ITEMS.map((item) => (
          <View key={item.key} style={[styles.cardShadow, { backgroundColor: theme.backgroundElement }]}>
            <View style={styles.cardClip}>
              <Image
                source={item.source}
                style={{ width: '100%', aspectRatio: item.ratio }}
                contentFit="cover"
              />
              <View style={styles.cardContent}>
                <ThemedText
                  type="default"
                  themeColor="heading"
                  style={styles.cardTitle}
                  numberOfLines={2}>
                  {item.title}
                </ThemedText>
                <ThemedText type="small" themeColor="textSecondary" numberOfLines={3}>
                  {item.description}
                </ThemedText>
                <ExploreButton style={styles.cardButton} />
              </View>
            </View>
          </View>
        ))}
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
  heading: {
    fontSize: 24,
    lineHeight: 30,
  },
  divider: {
    width: 48,
    height: 3,
    borderRadius: 2,
    marginTop: Spacing.two,
  },
  pressed: {
    opacity: 0.85,
  },
  heroShadow: {
    marginTop: Spacing.four,
    borderRadius: Spacing.three,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.14,
    shadowRadius: 14,
    elevation: 5,
  },
  heroClip: {
    borderRadius: Spacing.three,
    overflow: 'hidden',
  },
  heroOverlay: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(18, 40, 63, 0.78)',
    padding: Spacing.three,
    gap: Spacing.half,
  },
  heroTitle: {
    color: '#FFFFFF',
  },
  heroDescription: {
    color: '#E4E9F0',
    lineHeight: 19,
  },
  heroButton: {
    alignSelf: 'flex-start',
    marginTop: Spacing.two,
  },
  cardList: {
    marginTop: Spacing.four,
    gap: Spacing.four,
  },
  cardShadow: {
    borderRadius: Spacing.three,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.12,
    shadowRadius: 12,
    elevation: 4,
  },
  cardClip: {
    borderRadius: Spacing.three,
    overflow: 'hidden',
  },
  cardContent: {
    padding: Spacing.three,
    gap: Spacing.half,
  },
  cardTitle: {
    fontFamily: Fonts.bold,
  },
  cardButton: {
    alignSelf: 'flex-end',
    marginTop: Spacing.one,
  },
  exploreButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.half,
    backgroundColor: NAVY,
    paddingVertical: Spacing.two,
    paddingHorizontal: Spacing.three,
    borderRadius: 10,
  },
  exploreButtonText: {
    color: '#FFFFFF',
  },
});
