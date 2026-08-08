import { SymbolView } from 'expo-symbols';
import { Pressable, StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { Fonts, MaxContentWidth, Spacing } from '@/constants/theme';

const NAVY = '#15355A';
const GOLD = '#E0A93C';

export function RenewsBanner() {
  return (
    <View style={styles.section}>
      <View style={styles.card}>
        <View style={styles.logoRow}>
          <View style={styles.logoIconWrap}>
            <SymbolView
              name={{ ios: 'speedometer', android: 'speed', web: 'speed' }}
              size={22}
              tintColor="#FFFFFF"
            />
          </View>
          <View>
            <View style={styles.logoTopLine}>
              <ThemedText style={styles.logoRE}>RE</ThemedText>
              <ThemedText style={styles.logoEveryHour}>every hour</ThemedText>
            </View>
            <ThemedText style={styles.logoNews}>NEWS</ThemedText>
          </View>
        </View>

        <ThemedText type="smallBold" style={styles.tagline}>
          Pakistan&apos;s Online Real Estate News Platform
        </ThemedText>

        <ThemedText style={styles.heading}>Real Estate News and Market Updates</ThemedText>

        <View style={styles.divider} />

        <ThemedText style={styles.subtext}>
          Covering National, City, Corporate and Global Real Estate
        </ThemedText>

        <Pressable style={({ pressed }) => [styles.exploreButton, pressed && styles.pressed]}>
          <ThemedText type="small" style={styles.exploreButtonText}>
            Explore More
          </ThemedText>
          <SymbolView
            name={{ ios: 'arrow.right', android: 'arrow_forward', web: 'arrow_forward' }}
            size={12}
            tintColor={NAVY}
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
    backgroundColor: NAVY,
    borderRadius: Spacing.three,
    padding: Spacing.three,
    gap: Spacing.two,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.16,
    shadowRadius: 14,
    elevation: 5,
  },
  logoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.one,
  },
  logoIconWrap: {
    width: 36,
    height: 36,
    borderRadius: 18,
    borderWidth: 1.5,
    borderColor: 'rgba(255, 255, 255, 0.5)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoTopLine: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: Spacing.half,
  },
  logoRE: {
    fontSize: 20,
    lineHeight: 22,
    fontFamily: Fonts.bold,
    color: GOLD,
  },
  logoEveryHour: {
    fontSize: 10,
    color: '#FFFFFF',
  },
  logoNews: {
    fontSize: 20,
    lineHeight: 22,
    fontFamily: Fonts.bold,
    color: '#FFFFFF',
  },
  exploreButton: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-end',
    gap: Spacing.half,
    backgroundColor: '#FFFFFF',
    paddingVertical: Spacing.one,
    paddingHorizontal: Spacing.two,
    borderRadius: 16,
    marginTop: Spacing.one,
  },
  exploreButtonText: {
    color: NAVY,
  },
  pressed: {
    opacity: 0.85,
  },
  tagline: {
    marginTop: Spacing.one,
    color: GOLD,
    fontStyle: 'italic',
  },
  heading: {
    fontSize: 17,
    lineHeight: 22,
    fontFamily: Fonts.bold,
    color: '#FFFFFF',
  },
  divider: {
    height: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.25)',
  },
  subtext: {
    fontSize: 13,
    lineHeight: 18,
    color: '#C9D4E0',
  },
});
