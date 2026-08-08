import { ScrollView, StyleSheet, View } from 'react-native';

import { HomeHeader } from '@/components/header/home-header';
import { MediaResearchHub } from '@/components/home/media-research-hub';
import { NewsroomSection } from '@/components/home/newsroom-section';
import { PartnersSlider } from '@/components/home/partners-slider';
import { RenewsBanner } from '@/components/home/renews-banner';
import { ResearchSeries } from '@/components/home/research-series';
import { ServiceCards } from '@/components/home/service-cards';
import { SiteFooter } from '@/components/home/site-footer';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { MaxContentWidth, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

export default function HomeScreen() {
  const theme = useTheme();

  return (
    <ThemedView style={styles.screen}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        <HomeHeader />

        <View style={styles.hero}>
          <ThemedText type="title" themeColor="heading" style={styles.heading}>
            Shaping Policy Resources, Governance and National Direction
          </ThemedText>

          <View style={[styles.divider, { backgroundColor: theme.accent }]} />

          <ThemedText themeColor="textSecondary" style={styles.paragraph}>
            Independent research for better communities, responsible resource management and
            fairer consumer policy.
          </ThemedText>

          <View style={styles.quoteRow}>
            <View style={[styles.quoteBar, { backgroundColor: theme.accent }]} />
            <ThemedText type="smallBold" themeColor="accent" style={styles.quote}>
              FROM RESEARCH TO POLICY OUTCOMES, DEFINING PAKISTAN&apos;S NATIONAL PRIORITIES.
            </ThemedText>
          </View>
        </View>

        <View style={styles.servicesSection}>
          <ServiceCards />
        </View>

        <NewsroomSection />

        <ResearchSeries />

        <MediaResearchHub />

        <RenewsBanner />

        <PartnersSlider />

        <SiteFooter />
      </ScrollView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: Spacing.two,
  },
  hero: {
    maxWidth: MaxContentWidth,
    alignSelf: 'center',
    width: '100%',
    paddingHorizontal: Spacing.four,
    paddingTop: Spacing.five,
    gap: Spacing.three,
  },
  heading: {
    fontSize: 26,
    lineHeight: 34,
  },
  divider: {
    width: 48,
    height: 3,
    borderRadius: 2,
  },
  paragraph: {
    lineHeight: 22,
  },
  quoteRow: {
    flexDirection: 'row',
    gap: Spacing.two,
    marginTop: Spacing.one,
  },
  quoteBar: {
    width: 3,
    borderRadius: 2,
  },
  quote: {
    flex: 1,
    fontStyle: 'italic',
    lineHeight: 18,
  },
  servicesSection: {
    paddingTop: Spacing.four,
  },
});
