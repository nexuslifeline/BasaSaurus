import { useEffect } from 'react';
import { Modal, StyleSheet, Text, View } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSequence,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import { Check, RotateCcw } from 'lucide-react-native';

import { Mascot } from '@/components/mascot/Mascot';
import { colors } from '@/constants/colors';
import { radii, spacing } from '@/constants/spacing';
import { fonts, fontSizes } from '@/constants/typography';
import { useContentLayout } from '@/hooks/useContentLayout';

export type FeedbackKind = 'correct' | 'incorrect';

interface FeedbackOverlayProps {
  visible: boolean;
  kind: FeedbackKind | null;
  message?: string;
}

const COPY: Record<
  FeedbackKind,
  { badge: string; accent: string; soft: string; pill: string }
> = {
  correct: {
    badge: colors.primary,
    accent: colors.primaryDark,
    soft: colors.primarySoft,
    pill: '✔ Tamang sagot',
  },
  incorrect: {
    badge: colors.secondary,
    accent: colors.secondaryDark,
    soft: '#FFE8D6',
    pill: '↻ Subukan muli',
  },
};

/**
 * Full-window feedback beat (Modal) so the dim layer is not clipped by
 * Screen padding / ContentFrame on tablet.
 */
export function FeedbackOverlay({
  visible,
  kind,
  message,
}: FeedbackOverlayProps) {
  const { isLandscape } = useContentLayout();
  const scale = useSharedValue(0.6);
  const opacity = useSharedValue(0);
  const show = visible && !!kind;

  useEffect(() => {
    if (show) {
      opacity.value = withTiming(1, { duration: 160 });
      scale.value = withSequence(
        withSpring(1.12, { damping: 8, stiffness: 180 }),
        withSpring(1, { damping: 12, stiffness: 160 }),
      );
      return;
    }

    opacity.value = withTiming(0, { duration: 120 });
    scale.value = withTiming(0.6, { duration: 120 });
  }, [show, opacity, scale]);

  const panelStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [{ scale: scale.value }],
  }));

  if (!kind) {
    return null;
  }

  const copy = COPY[kind];
  const isCorrect = kind === 'correct';

  return (
    <Modal
      visible={show}
      transparent
      animationType="fade"
      statusBarTranslucent
      onRequestClose={() => {
        // Auto-dismissed by game flow; block Android back during feedback.
      }}
    >
      <View style={styles.overlay} pointerEvents="auto">
        <Animated.View
          style={[
            styles.panel,
            isLandscape && styles.panelLandscape,
            { backgroundColor: colors.card, borderColor: copy.badge },
            panelStyle,
          ]}
        >
          <View
            style={[
              styles.badge,
              isLandscape && styles.badgeLandscape,
              { backgroundColor: copy.badge },
            ]}
          >
            {isCorrect ? (
              <Check
                color={colors.white}
                size={isLandscape ? 36 : 52}
                strokeWidth={4}
              />
            ) : (
              <RotateCcw
                color={colors.white}
                size={isLandscape ? 32 : 44}
                strokeWidth={3.5}
              />
            )}
          </View>

          <Mascot
            expression={isCorrect ? 'celebrating' : 'encouraging'}
            size={isLandscape ? 72 : 120}
            bounce={false}
          />

          <Text
            style={[
              styles.title,
              isLandscape && styles.titleLandscape,
              { color: copy.accent },
            ]}
          >
            {message ?? (isCorrect ? 'Tama!' : 'Mali')}
          </Text>

          <View style={[styles.pill, { backgroundColor: copy.soft }]}>
            <Text style={[styles.pillText, { color: copy.accent }]}>
              {copy.pill}
            </Text>
          </View>
        </Animated.View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    width: '100%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.overlay,
    paddingHorizontal: spacing.lg,
  },
  panel: {
    width: '100%',
    maxWidth: 340,
    borderRadius: radii.xl,
    borderWidth: 4,
    paddingVertical: spacing.xl,
    paddingHorizontal: spacing.lg,
    alignItems: 'center',
    gap: spacing.sm,
  },
  panelLandscape: {
    maxWidth: 520,
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    paddingVertical: spacing.md,
    gap: spacing.md,
  },
  badge: {
    width: 88,
    height: 88,
    borderRadius: 44,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.xs,
  },
  badgeLandscape: {
    width: 56,
    height: 56,
    borderRadius: 28,
    marginBottom: 0,
  },
  title: {
    fontFamily: fonts.display,
    fontSize: fontSizes.hero,
    textAlign: 'center',
  },
  titleLandscape: {
    fontSize: fontSizes.xxl,
  },
  pill: {
    marginTop: spacing.sm,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    borderRadius: radii.pill,
  },
  pillText: {
    fontFamily: fonts.body,
    fontSize: fontSizes.md,
  },
});
