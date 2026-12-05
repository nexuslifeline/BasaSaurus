import { type ReactNode } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { colors } from '@/constants/colors';
import { radii, spacing } from '@/constants/spacing';
import { fonts, fontSizes } from '@/constants/typography';
import { useContentLayout } from '@/hooks/useContentLayout';

interface QuestionCardProps {
  prompt?: string;
  children: ReactNode;
}

export function QuestionCard({ prompt, children }: QuestionCardProps) {
  const { isLandscape } = useContentLayout();

  return (
    <View style={[styles.card, isLandscape && styles.cardLandscape]}>
      {prompt ? <Text style={styles.prompt}>{prompt}</Text> : null}
      <View style={styles.body}>{children}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.card,
    borderRadius: radii.xl,
    padding: spacing.lg,
    borderWidth: 3,
    borderColor: colors.creamDark,
    shadowColor: colors.shadow,
    shadowOpacity: 1,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 5 },
    elevation: 4,
    minHeight: 220,
    justifyContent: 'center',
  },
  cardLandscape: {
    minHeight: 0,
    padding: spacing.md,
  },
  prompt: {
    fontFamily: fonts.heading,
    fontSize: fontSizes.lg,
    color: colors.text,
    textAlign: 'center',
    marginBottom: spacing.md,
  },
  body: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});
