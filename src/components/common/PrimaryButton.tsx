import { Pressable, StyleSheet, Text, View, type ViewStyle } from 'react-native';
import type { LucideIcon } from 'lucide-react-native';

import { colors } from '@/constants/colors';
import { radii, spacing } from '@/constants/spacing';
import { fonts, fontSizes } from '@/constants/typography';

interface PrimaryButtonProps {
  label: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'accent' | 'ghost' | 'danger';
  disabled?: boolean;
  style?: ViewStyle;
  /** Optional leading icon for preschool action clarity. */
  icon?: LucideIcon;
}

const variantStyles = {
  primary: {
    background: colors.primary,
    shadow: colors.primaryDark,
    text: colors.white,
  },
  secondary: {
    background: colors.secondary,
    shadow: colors.secondaryDark,
    text: colors.white,
  },
  accent: {
    background: colors.accent,
    shadow: '#E6C020',
    text: colors.text,
  },
  ghost: {
    background: colors.card,
    shadow: colors.creamDark,
    text: colors.text,
  },
  danger: {
    background: colors.danger,
    shadow: colors.dangerDark,
    text: colors.white,
  },
} as const;

export function PrimaryButton({
  label,
  onPress,
  variant = 'primary',
  disabled = false,
  style,
  icon: Icon,
}: PrimaryButtonProps) {
  const palette = variantStyles[variant];

  return (
    <Pressable
      accessibilityRole="button"
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        styles.pressable,
        disabled && styles.disabled,
        style,
        { transform: [{ translateY: pressed && !disabled ? 4 : 0 }] },
      ]}
    >
      <View
        style={[
          styles.button,
          {
            backgroundColor: palette.background,
            borderBottomColor: palette.shadow,
          },
        ]}
      >
        <View style={styles.content}>
          {Icon ? (
            <Icon color={palette.text} size={26} strokeWidth={2.75} />
          ) : null}
          <Text style={[styles.label, { color: palette.text }]}>{label}</Text>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  pressable: {
    width: '100%',
  },
  button: {
    minHeight: 64,
    borderRadius: radii.xl,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.lg,
    borderBottomWidth: 6,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
  },
  label: {
    fontFamily: fonts.display,
    fontSize: fontSizes.lg,
    letterSpacing: 0.5,
    textAlign: 'center',
  },
  disabled: {
    opacity: 0.5,
  },
});
