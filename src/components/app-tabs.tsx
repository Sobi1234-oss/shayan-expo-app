import { Ionicons } from '@expo/vector-icons';
import { Tabs, TabList, TabTrigger, TabSlot, TabTriggerSlotProps } from 'expo-router/ui';
import { Pressable, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { ThemedText } from './themed-text';

import { useTheme } from '@/hooks/use-theme';
import { Spacing } from '@/constants/theme';

export default function AppTabs() {
  const insets = useSafeAreaInsets();
  const theme = useTheme();

  return (
    <Tabs>
      <TabSlot />
      <TabList
        style={[
          styles.tabList,
          { backgroundColor: theme.background, paddingBottom: insets.bottom },
        ]}>
        <TabTrigger name="home" href="/" asChild>
          <TabButton icon="home" iconOutline="home-outline">
            Home
          </TabButton>
        </TabTrigger>
        <TabTrigger name="explore" href="/explore" asChild>
          <TabButton icon="compass" iconOutline="compass-outline">
            Explore
          </TabButton>
        </TabTrigger>
      </TabList>
    </Tabs>
  );
}

function TabButton({
  children,
  icon,
  iconOutline,
  isFocused,
  ...props
}: TabTriggerSlotProps & {
  icon: keyof typeof Ionicons.glyphMap;
  iconOutline: keyof typeof Ionicons.glyphMap;
}) {
  const theme = useTheme();

  return (
    <Pressable {...props} style={styles.tabButton}>
      <Ionicons
        name={isFocused ? icon : iconOutline}
        size={24}
        color={isFocused ? theme.heading : theme.textSecondary}
      />
      <ThemedText type="small" themeColor={isFocused ? 'heading' : 'textSecondary'}>
        {children}
      </ThemedText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  tabList: {
    flexDirection: 'row',
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: 'rgba(128, 128, 128, 0.3)',
  },
  tabButton: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.half,
    paddingVertical: 5,
  },
});
