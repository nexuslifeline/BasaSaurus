import { StyleSheet, Text, View } from 'react-native';
import { Lock } from 'lucide-react-native';

import { DinosaurSvg } from '@/components/mascot/DinosaurSvg';
import { colors } from '@/constants/colors';
import { radii, spacing } from '@/constants/spacing';
import { fonts, fontSizes } from '@/constants/typography';
import type { DinosaurDefinition } from '@/types/learning';

interface DinosaurCardProps {
  dinosaur: DinosaurDefinition;
  unlocked: boolean;
}

export function DinosaurCard({ dinosaur, unlocked }: DinosaurCardProps) {
  return (
    <View style={[styles.card, !unlocked && styles.locked]}>
      <View style={[styles.art, { backgroundColor: `${dinosaur.color}33` }]}>
        {unlocked ? (
          <DinosaurSvg size={96} expression="happy" />
        ) : (
          <Lock size={36} color={colors.textMuted} />
        )}
      </View>
      <Text style={styles.name}>{unlocked ? dinosaur.name : '???'}</Text>
      <Text style={styles.meta}>
        {unlocked
          ? dinosaur.personality
          : `${dinosaur.starsRequired} bituin`}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: '47%',
    backgroundColor: colors.card,
    borderRadius: radii.lg,
    padding: spacing.md,
    marginBottom: spacing.md,
    borderWidth: 3,
    borderColor: colors.primarySoft,
    alignItems: 'center',
  },
  locked: {
    opacity: 0.7,
    borderColor: colors.locked,
  },
  art: {
    width: 110,
    height: 110,
    borderRadius: radii.md,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.sm,
  },
  name: {
    fontFamily: fonts.heading,
    fontSize: fontSizes.md,
    color: colors.text,
  },
  meta: {
    fontFamily: fonts.bodyRegular,
    fontSize: fontSizes.sm,
    color: colors.textSoft,
    textAlign: 'center',
    marginTop: 2,
  },
});
