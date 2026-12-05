import { StyleSheet, Text, View } from 'react-native';
import { Star } from 'lucide-react-native';

import { colors } from '@/constants/colors';
import { spacing } from '@/constants/spacing';
import { fonts, fontSizes } from '@/constants/typography';

interface StarRewardProps {
  count: number;
}

export function StarReward({ count }: StarRewardProps) {
  return (
    <View style={styles.row}>
      {Array.from({ length: 3 }).map((_, index) => {
        const filled = index < count;
        return (
          <Star
            key={`star-${index}`}
            size={42}
            color={filled ? colors.accent : colors.locked}
            fill={filled ? colors.accent : 'transparent'}
          />
        );
      })}
      <Text style={styles.label}>+{count}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  label: {
    marginLeft: spacing.sm,
    fontFamily: fonts.display,
    fontSize: fontSizes.xl,
    color: colors.text,
  },
});
