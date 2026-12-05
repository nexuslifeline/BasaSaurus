import { type ReactNode } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';

import { spacing } from '@/constants/spacing';
import { useContentLayout } from '@/hooks/useContentLayout';

interface GameBodyProps {
  /** Prompt / question card area. */
  prompt: ReactNode;
  /** Answer choices / interactive zone. */
  choices: ReactNode;
}

/**
 * Portrait: stacked prompt → choices.
 * Landscape: prompt left, choices right (fits short height).
 * Short screens: scroll when stacked.
 */
export function GameBody({ prompt, choices }: GameBodyProps) {
  const { isLandscape, needsScroll } = useContentLayout();

  if (isLandscape) {
    return (
      <View style={styles.landscapeRow}>
        <View style={styles.landscapePane}>{prompt}</View>
        <View style={[styles.landscapePane, styles.landscapeChoices]}>{choices}</View>
      </View>
    );
  }

  const stacked = (
    <View style={[styles.portrait, needsScroll && styles.portraitScrollable]}>
      {prompt}
      {choices}
    </View>
  );

  if (needsScroll) {
    return (
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {stacked}
      </ScrollView>
    );
  }

  return stacked;
}

const styles = StyleSheet.create({
  scroll: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingBottom: spacing.md,
  },
  portrait: {
    flex: 1,
    gap: spacing.sm,
  },
  portraitScrollable: {
    flex: undefined,
  },
  landscapeRow: {
    flex: 1,
    flexDirection: 'row',
    gap: spacing.md,
    alignItems: 'stretch',
  },
  landscapePane: {
    flex: 1,
    gap: spacing.sm,
    justifyContent: 'center',
  },
  landscapeChoices: {
    justifyContent: 'center',
  },
});
