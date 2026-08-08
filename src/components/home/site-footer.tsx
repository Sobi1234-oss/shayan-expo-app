import { FontAwesome6 } from '@expo/vector-icons';
import { AndroidSymbol, SFSymbol, SymbolView } from 'expo-symbols';
import { StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { Fonts, MaxContentWidth, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

type Pillar = {
  key: string;
  icon: { ios: SFSymbol; android: AndroidSymbol };
  title: string;
  description: string;
};

const PILLARS: Pillar[] = [
  {
    key: 'urban-regional',
    icon: { ios: 'building.2', android: 'location_city' },
    title: 'Urban & Regional Development',
    description:
      'Research and policy solutions for sustainable cities, resilient communities and inclusive regional growth.',
  },
  {
    key: 'natural-resources',
    icon: { ios: 'leaf', android: 'eco' },
    title: 'Natural Resources',
    description:
      'Evidence based insights on water, land, energy, minerals and environment for responsible resource management.',
  },
  {
    key: 'consumer-policy',
    icon: { ios: 'checkmark.shield', android: 'verified_user' },
    title: 'Consumer Policy',
    description:
      'Strengthening consumer rights, market fairness, quality standards and effective regulatory frameworks.',
  },
  {
    key: 'governance-policy',
    icon: { ios: 'building.columns', android: 'account_balance' },
    title: 'Governance & Public Policy',
    description:
      'Improving laws, institutions and public systems for accountability, transparency and better public service delivery.',
  },
];

const SOCIAL_LINKS = ['facebook', 'threads', 'instagram', 'youtube', 'linkedin', 'x-twitter', 'tiktok'];

export function SiteFooter() {
  const theme = useTheme();

  return (
    <View style={styles.section}>
      <ThemedText style={[styles.brandMark, { color: theme.accent }]}>
        SyedShayan<ThemedText style={styles.brandMarkDot}>.Com</ThemedText>
      </ThemedText>

      <ThemedText themeColor="textSecondary" style={styles.quote}>
        Development is not measured by what we build. It is measured by how we improve lives,
        protect resources and shape better policies.
      </ThemedText>

      <View style={styles.pillarGrid}>
        {PILLARS.map((pillar) => (
          <View key={pillar.key} style={styles.pillarItem}>
            <View style={[styles.pillarIconWrap, { borderColor: theme.accent }]}>
              <SymbolView
                name={{ ios: pillar.icon.ios, android: pillar.icon.android, web: pillar.icon.android }}
                size={24}
                tintColor={theme.accent}
              />
            </View>
            <ThemedText type="smallBold" themeColor="heading" style={styles.pillarTitle}>
              {pillar.title}
            </ThemedText>
            <ThemedText type="small" themeColor="textSecondary" style={styles.pillarDescription}>
              {pillar.description}
            </ThemedText>
          </View>
        ))}
      </View>

      <View style={[styles.membershipBadge, { borderColor: theme.accent }]}>
        <ThemedText type="smallBold" themeColor="heading">
          Membership Access
        </ThemedText>
      </View>

      <ThemedText themeColor="textSecondary" style={styles.bodyText}>
        Members are provided with a profile, access to community initiatives, early research
        reports, and participation in think tank surveys.
      </ThemedText>

      <View style={styles.diamondRow}>
        <View style={[styles.diamondLine, { backgroundColor: theme.backgroundSelected }]} />
        <View style={[styles.diamond, { backgroundColor: theme.accent }]} />
        <View style={[styles.diamondLine, { backgroundColor: theme.backgroundSelected }]} />
      </View>

      <View style={styles.socialRow}>
        {SOCIAL_LINKS.map((name) => (
          <FontAwesome6 key={name} name={name} size={20} color={theme.accent} />
        ))}
      </View>

      <ThemedText type="small" themeColor="textSecondary" style={styles.copyright}>
        © syedshayan.com
      </ThemedText>
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    maxWidth: MaxContentWidth,
    alignSelf: 'center',
    width: '100%',
    alignItems: 'center',
    paddingHorizontal: Spacing.four,
    paddingTop: Spacing.six,
    paddingBottom: Spacing.five,
    gap: Spacing.three,
  },
  brandMark: {
    fontSize: 26,
    fontFamily: Fonts.bold,
    fontStyle: 'italic',
  },
  brandMarkDot: {
    fontSize: 18,
  },
  quote: {
    textAlign: 'center',
    fontStyle: 'italic',
    lineHeight: 21,
  },
  bodyText: {
    textAlign: 'center',
    lineHeight: 20,
  },
  pillarGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: Spacing.four,
    marginTop: Spacing.two,
    alignSelf: 'stretch',
  },
  pillarItem: {
    width: '48%',
    alignItems: 'center',
    gap: Spacing.one,
  },
  pillarIconWrap: {
    width: 56,
    height: 56,
    borderRadius: 28,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pillarTitle: {
    textAlign: 'center',
  },
  pillarDescription: {
    textAlign: 'center',
    lineHeight: 17,
  },
  membershipBadge: {
    marginTop: Spacing.three,
    paddingVertical: Spacing.one,
    paddingHorizontal: Spacing.four,
    borderRadius: 20,
    borderWidth: 1,
    backgroundColor: 'rgba(216, 175, 94, 0.15)',
  },
  diamondRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
    alignSelf: 'stretch',
    marginTop: Spacing.one,
  },
  diamondLine: {
    flex: 1,
    height: 1,
  },
  diamond: {
    width: 8,
    height: 8,
    transform: [{ rotate: '45deg' }],
  },
  socialRow: {
    flexDirection: 'row',
    gap: Spacing.three,
    marginTop: Spacing.one,
  },
  copyright: {
    marginTop: Spacing.one,
  },
});
