import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Check, X } from 'lucide-react-native';

import { colors } from '@/constants/colors';
import { radii, spacing } from '@/constants/spacing';
import { fonts, fontSizes } from '@/constants/typography';
import type { AnswerState } from '@/types/game';

interface AnswerOptionProps {
  label: string;
  onPress: () => void;
  state?: AnswerState;
  disabled?: boolean;
}

export function AnswerOption({
  label,
  onPress,
  state = 'idle',
  disabled = false,
}: AnswerOptionProps) {
  const isCorrect = state === 'correct';
  const isIncorrect = state === 'incorrect';

  const backgroundColor = isCorrect
    ? colors.primarySoft
    : isIncorrect
      ? '#FFE8D6'
      : colors.cream;

  const borderColor = isCorrect
    ? colors.primary
    : isIncorrect
      ? colors.secondary
      : colors.creamDark;

  return (
    <Pressable
      accessibilityRole="button"
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        styles.option,
        {
          backgroundColor,
          borderColor,
          transform: [{ scale: pressed && !disabled ? 0.98 : 1 }],
        },
      ]}
    >
      <Text style={styles.label}>{label}</Text>
      {isCorrect ? (
        <View style={[styles.iconBadge, styles.correctBadge]}>
          <Check color={colors.white} size={22} strokeWidth={3.5} />
        </View>
      ) : null}
      {isIncorrect ? (
        <View style={[styles.iconBadge, styles.incorrectBadge]}>
          <X color={colors.white} size={22} strokeWidth={3.5} />
        </View>
      ) : null}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  option: {
    minHeight: 68,
    borderRadius: radii.lg,
    borderWidth: 3,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.sm,
    flexDirection: 'row',
    gap: spacing.sm,
  },
  label: {
    fontFamily: fonts.reading,
    fontSize: fontSizes.xl,
    color: colors.text,
    letterSpacing: 1,
  },
  iconBadge: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  correctBadge: {
    backgroundColor: colors.primary,
  },
  incorrectBadge: {
    backgroundColor: colors.secondary,
  },
});
