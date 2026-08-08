import { Image } from 'expo-image';
import { SymbolView } from 'expo-symbols';
import { Pressable, StyleProp, StyleSheet, View, ViewStyle } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { MaxContentWidth, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

type NewsTile = {
  key: string;
  source: number;
  ratio: number;
};

const NEWS_TILES: NewsTile[] = [
  {
    key: 'electricity',
    source: require('@/assets/images/news-area/pic1.png'),
    ratio: 491 / 291,
  },
  {
    key: 'admin-future',
    source: require('@/assets/images/news-area/pic2.png'),
    ratio: 473 / 292,
  },
  {
    key: 'national-affairs',
    source: require('@/assets/images/news-area/pic3.png'),
    ratio: 492 / 366,
  },
  {
    key: 'on-this-date',
    source: require('@/assets/images/news-area/pic5.png'),
    ratio: 331 / 707,
  },
  {
    key: 'real-estate-index',
    source: require('@/assets/images/news-area/pic4.png'),
    ratio: 496 / 360,
  },
];

function ViewAllLink({ style }: { style?: StyleProp<ViewStyle> }) {
  const theme = useTheme();

  return (
    <Pressable style={[styles.viewAll, style]}>
      <ThemedText type="smallBold" themeColor="accent">
        View All
      </ThemedText>
      <SymbolView
        name={{ ios: 'chevron.down', android: 'expand_more', web: 'expand_more' }}
        size={16}
        tintColor={theme.accent}
      />
    </Pressable>
  );
}

export function NewsroomSection() {
  const theme = useTheme();

  return (
    <View style={styles.section}>
      <ThemedText type="subtitle" themeColor="heading" style={styles.heading}>
        From the{' '}
        <ThemedText type="subtitle" themeColor="accent" style={styles.heading}>
          Newsroom
        </ThemedText>
      </ThemedText>

      <ThemedText themeColor="textSecondary" style={styles.subheading}>
        Reports, policy briefs, and real-time data from SyedShayan.com.
      </ThemedText>

      <View style={styles.tileList}>
        {NEWS_TILES.map((tile) => (
          <View key={tile.key}>
            <Pressable style={({ pressed }) => pressed && styles.pressed}>
              <View style={[styles.tileShadow, { backgroundColor: theme.backgroundElement }]}>
                <View style={styles.tileClip}>
                  <Image
                    source={tile.source}
                    style={{ width: '100%', aspectRatio: tile.ratio }}
                    contentFit="cover"
                  />
                </View>
              </View>
            </Pressable>

            {tile.key === 'national-affairs' && <ViewAllLink style={styles.viewAllInline} />}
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
  subheading: {
    marginTop: Spacing.one,
    lineHeight: 20,
  },
  tileList: {
    marginTop: Spacing.four,
    gap: Spacing.four,
  },
  tileShadow: {
    borderRadius: Spacing.three,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.12,
    shadowRadius: 12,
    elevation: 4,
  },
  tileClip: {
    borderRadius: Spacing.three,
    overflow: 'hidden',
  },
  pressed: {
    opacity: 0.85,
  },
  viewAll: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.half,
  },
  viewAllInline: {
    alignSelf: 'center',
    marginTop: Spacing.four,
    marginBottom: Spacing.three,
  },
});
