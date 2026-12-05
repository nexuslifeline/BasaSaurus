import { StyleSheet, Text, View } from 'react-native';
import { Star } from 'lucide-react-native';

import { colors } from '@/constants/colors';
import { radii, spacing } from '@/constants/spacing';
import { fonts, fontSizes } from '@/constants/typography';

interface StarBadgeProps {
  stars: number;
}

export function StarBadge({ stars }: StarBadgeProps) {
  return (
    <View style={styles.badge}>
      <Star color={colors.accent} fill={colors.accent} size={22} />
      <Text style={styles.count}>{stars}</Text>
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
});
