import { Image } from 'expo-image';
import { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';

import { ThemedText } from '@/components/themed-text';
import { MaxContentWidth, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

type Partner = {
  key: string;
  source: number;
  url: string;
};

const PARTNERS: Partner[] = [
  {
    key: 'jaidad-online',
    source: require('@/assets/images/clients-images/pic1.png'),
    url: 'www.jaidadonline.co',
  },
  {
    key: 'rentahome',
    source: require('@/assets/images/clients-images/pic2.png'),
    url: 'www.rentahome.pk',
  },
  {
    key: 'shehrbeen',
    source: require('@/assets/images/clients-images/pic3.png'),
    url: 'www.shehrbeen.com',
  },
  {
    key: 'shakehands',
    source: require('@/assets/images/clients-images/pic4.png'),
    url: 'www.shakehands.pk',
  },
];

const ITEM_WIDTH = 130;
const ITEM_GAP = Spacing.five;
const SET_WIDTH = PARTNERS.length * (ITEM_WIDTH + ITEM_GAP);
const LOOP_DURATION = 14000;
const DOUBLED_PARTNERS = [...PARTNERS, ...PARTNERS];

export function PartnersSlider() {
  const theme = useTheme();
  const translateX = useSharedValue(0);

  useEffect(() => {
    translateX.value = withRepeat(
      withTiming(-SET_WIDTH, { duration: LOOP_DURATION, easing: Easing.linear }),
      -1,
      false
    );
  }, [translateX]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: translateX.value }],
  }));

  return (
    <View style={styles.section}>
      <View style={styles.headingRow}>
        <View style={[styles.headingLine, { backgroundColor: theme.backgroundSelected }]} />
        <ThemedText type="smallBold" themeColor="heading" style={styles.headingText}>
          Part of SyedShayan.com
        </ThemedText>
        <View style={[styles.headingLine, { backgroundColor: theme.backgroundSelected }]} />
      </View>

      <View style={styles.track}>
        <Animated.View style={[styles.row, animatedStyle]}>
          {DOUBLED_PARTNERS.map((partner, index) => (
            <View key={`${partner.key}-${index}`} style={styles.item}>
              <View style={styles.logoChip}>
                <Image source={partner.source} style={styles.logo} contentFit="contain" />
              </View>
              <ThemedText type="small" themeColor="textSecondary" style={styles.url}>
                {partner.url}
              </ThemedText>
            </View>
          ))}
        </Animated.View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    maxWidth: MaxContentWidth,
    alignSelf: 'center',
    width: '100%',
    paddingTop: Spacing.five,
  },
  headingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.three,
    paddingHorizontal: Spacing.four,
  },
  headingLine: {
    flex: 1,
    maxWidth: 40,
    height: 1,
  },
  headingText: {
    fontSize: 13,
  },
  track: {
    marginTop: Spacing.four,
    overflow: 'hidden',
  },
  row: {
    flexDirection: 'row',
  },
  item: {
    width: ITEM_WIDTH,
    marginRight: ITEM_GAP,
    alignItems: 'center',
    gap: Spacing.one,
  },
  logoChip: {
    width: ITEM_WIDTH,
    height: 64,
    borderRadius: Spacing.two,
    backgroundColor: '#FFFFFF',
    padding: Spacing.two,
  },
  logo: {
    width: '100%',
    height: '100%',
  },
  url: {
    fontSize: 11,
  },
});
