import { Image } from 'expo-image';
import { SymbolView } from 'expo-symbols';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Fonts, Spacing } from '@/constants/theme';

const NAVY = '#12283F';

type HomeHeaderProps = {
  title?: string;
  onMenuPress?: () => void;
  onBellPress?: () => void;
};

export function HomeHeader({ title = 'SyedShayan.com', onMenuPress, onBellPress }: HomeHeaderProps) {
  const insets = useSafeAreaInsets();

  return (
    <View style={styles.container}>
      <Image
        source={require('@/assets/images/header-bg.png')}
        style={StyleSheet.absoluteFill}
        contentFit="cover"
      />

      <View style={[styles.topRow, { paddingTop: insets.top + Spacing.three }]}>
        <View style={styles.logoWrap}>
          <Image
            source={require('@/assets/images/brand-logo.png')}
            style={styles.logo}
            contentFit="cover"
          />
        </View>

        <Text style={styles.title} numberOfLines={1}>
          {title}
        </Text>

        <View style={styles.actions}>
          <Pressable onPress={onMenuPress} style={styles.iconButton} hitSlop={8}>
            <SymbolView
              name={{ ios: 'line.3.horizontal', android: 'menu', web: 'menu' }}
              size={24}
              tintColor={NAVY}
            />
          </Pressable>
          <Pressable onPress={onBellPress} style={styles.iconButton} hitSlop={8}>
            <SymbolView
              name={{ ios: 'bell', android: 'notifications', web: 'notifications' }}
              size={24}
              tintColor={NAVY}
            />
          </Pressable>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    minHeight: 220,
    overflow: 'hidden',
    borderBottomLeftRadius: 35,
    borderBottomRightRadius: 35,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.four,
    gap: Spacing.three,
  },
  logoWrap: {
    width: 44,
    height: 44,
    borderRadius: 12,
    overflow: 'hidden',
    backgroundColor: NAVY,
  },
  logo: {
    width: '100%',
    height: '100%',
  },
  title: {
    flex: 1,
    textAlign: 'center',
    fontSize: 18,
    fontFamily: Fonts.bold,
    color: NAVY,
  },
  actions: {
    flexDirection: 'row',
    gap: Spacing.two,
  },
  iconButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.55)',
  },
});
