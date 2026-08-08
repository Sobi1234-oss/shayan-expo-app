import { Pressable, StyleProp, StyleSheet, ViewStyle } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

type ButtonVariant = 'primary' | 'secondary' | 'outline';

type ButtonProps = {
  title: string;
  onPress?: () => void;
  variant?: ButtonVariant;
  style?: StyleProp<ViewStyle>;
};

export function Button({ title, onPress, variant = 'primary', style }: ButtonProps) {
  const theme = useTheme();

  const variantStyle: ViewStyle =
    variant === 'primary'
      ? { backgroundColor: theme.accent }
      : variant === 'secondary'
        ? { backgroundColor: theme.backgroundElement }
        : { backgroundColor: 'transparent', borderWidth: 1, borderColor: theme.accent };

  const textColor = variant === 'secondary' ? theme.text : variant === 'outline' ? theme.accent : '#FFFFFF';

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.base, variantStyle, pressed && styles.pressed, style]}>
      <ThemedText
        type="smallBold"
        style={[styles.label, { color: textColor }]}
        numberOfLines={1}
        adjustsFontSizeToFit
        minimumFontScale={0.8}>
        {title}
      </ThemedText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    paddingVertical: Spacing.two,
    paddingHorizontal: Spacing.four,
    borderRadius: Spacing.three,
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: {
    textAlign: 'center',
  },
  pressed: {
    opacity: 0.8,
  },
});
