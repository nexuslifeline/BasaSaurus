import { StyleSheet, Text, View } from 'react-native';
import { Star } from 'lucide-react-native';

import { colors } from '@/constants/colors';
import { radii, spacing } from '@/constants/spacing';
import { fonts, fontSizes } from '@/constants/typography';

interface StarBadgeProps {
  stars: number;
  /** Optional light progress line (home). */
  completedQuestions?: number;
}

export function StarBadge({ stars, completedQuestions }: StarBadgeProps) {
  const showQuestions =
    typeof completedQuestions === 'number' && completedQuestions > 0;

  return (
    <View
      style={styles.badge}
      accessible
      accessibilityRole="text"
      accessibilityLabel={
        showQuestions
          ? `${stars} bituin, ${completedQuestions} tanong ang natapos`
          : `${stars} bituin`
      }
    >
      <Star color={colors.accent} fill={colors.accent} size={22} />
      <Text style={styles.count}>{stars}</Text>
      {showQuestions ? (
        <Text style={styles.questions}>{completedQuestions} tanong</Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    backgroundColor: colors.card,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: radii.pill,
    borderWidth: 2,
    borderColor: colors.accentSoft,
  },
  count: {
    fontFamily: fonts.display,
    fontSize: fontSizes.md,
    color: colors.text,
    minWidth: 20,
  },
  questions: {
    fontFamily: fonts.bodyRegular,
    fontSize: fontSizes.sm,
    color: colors.textSoft,
    marginLeft: spacing.xs,
    paddingLeft: spacing.sm,
    borderLeftWidth: 2,
    borderLeftColor: colors.creamDark,
  },
});
