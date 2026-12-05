import { Pressable, StyleSheet, Text, View } from 'react-native';
import {
  BookOpen,
  CircleHelp,
  Image as ImageIcon,
  Lock,
  Puzzle,
  Volume2,
  type LucideIcon,
} from 'lucide-react-native';

import { ProgressBar } from '@/components/common/ProgressBar';
import { colors } from '@/constants/colors';
import { radii, spacing } from '@/constants/spacing';
import { fonts, fontSizes } from '@/constants/typography';
import type { ActivityDefinition } from '@/types/learning';

interface ActivityCardProps {
  activity: ActivityDefinition;
  progress: number;
  onPress: () => void;
  step?: number;
  recommended?: boolean;
  offset?: 'left' | 'right' | 'none';
  /** Tighter layout so all map games can fit on one screen. */
  compact?: boolean;
}

const ACTIVITY_ICONS: Record<string, LucideIcon> = {
  syllables: Volume2,
  'build-word': Puzzle,
  'guess-word': CircleHelp,
  'find-picture': ImageIcon,
  sentences: BookOpen,
};

export function ActivityCard({
  activity,
  progress,
  onPress,
  step,
  recommended = false,
  offset = 'none',
  compact = false,
}: ActivityCardProps) {
  const isLocked =
    activity.status === 'locked' || activity.status === 'coming-soon';
  const Icon = ACTIVITY_ICONS[activity.id] ?? BookOpen;
  const iconSize = compact ? 22 : 30;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled: isLocked && activity.status === 'locked' }}
      disabled={isLocked && activity.status === 'locked'}
      onPress={onPress}
      style={({ pressed }) => [
        styles.card,
        compact ? styles.cardCompact : styles.cardRoomy,
        offset === 'none' ? styles.cardFull : styles.cardPath,
        { borderColor: activity.accentColor },
        recommended && styles.recommended,
        offset === 'left' && styles.offsetLeft,
        offset === 'right' && styles.offsetRight,
        isLocked && styles.lockedCard,
        pressed && !isLocked && styles.pressed,
      ]}
    >
      <View
        style={[
          styles.iconWrap,
          compact && styles.iconWrapCompact,
          { backgroundColor: activity.accentColor },
        ]}
      >
        <Icon color={colors.white} size={iconSize} strokeWidth={2.5} />
        {step != null ? (
          <View style={[styles.stepBadge, compact && styles.stepBadgeCompact]}>
            <Text style={[styles.stepText, compact && styles.stepTextCompact]}>
              {step}
            </Text>
          </View>
        ) : null}
      </View>

      <View style={styles.content}>
        {recommended && !isLocked ? (
          <Text
            style={[
              styles.recommendedLabel,
              compact && styles.recommendedLabelCompact,
              { color: activity.accentColor },
            ]}
          >
            Tara dito!
          </Text>
        ) : null}
        <Text style={[styles.title, compact && styles.titleCompact]} numberOfLines={1}>
          {activity.title}
        </Text>
        {!compact ? (
          <Text style={styles.description}>{activity.description}</Text>
        ) : null}
        {!isLocked ? (
          <View style={styles.progressWrap}>
            <ProgressBar
              progress={progress}
              color={activity.accentColor}
              height={compact ? 8 : 10}
            />
          </View>
        ) : (
          <View style={styles.lockedRow}>
            <Lock size={compact ? 14 : 16} color={colors.textMuted} />
            <Text style={styles.lockedText}>
              {activity.status === 'coming-soon' ? 'Malapit na!' : 'Naka-lock'}
            </Text>
          </View>
        )}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    backgroundColor: colors.card,
    borderRadius: radii.lg,
    borderWidth: 3,
    shadowColor: colors.shadow,
    shadowOpacity: 1,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 3,
  },
  cardRoomy: {
    padding: spacing.md,
    gap: spacing.md,
    marginBottom: spacing.md,
  },
  cardCompact: {
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    marginBottom: 0,
    minHeight: 72,
  },
  cardFull: {
    width: '100%',
  },
  cardPath: {
    width: '94%',
  },
  recommended: {
    borderWidth: 4,
  },
  offsetLeft: {
    alignSelf: 'flex-start',
  },
  offsetRight: {
    alignSelf: 'flex-end',
  },
  lockedCard: {
    opacity: 0.75,
  },
  pressed: {
    opacity: 0.92,
    transform: [{ scale: 0.99 }],
  },
  iconWrap: {
    width: 64,
    height: 64,
    borderRadius: radii.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconWrapCompact: {
    width: 48,
    height: 48,
    borderRadius: radii.sm,
  },
  stepBadge: {
    position: 'absolute',
    top: -6,
    left: -6,
    minWidth: 22,
    height: 22,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 5,
    backgroundColor: colors.text,
    borderWidth: 2,
    borderColor: colors.card,
  },
  stepBadgeCompact: {
    minWidth: 18,
    height: 18,
    borderRadius: 9,
    top: -5,
    left: -5,
    paddingHorizontal: 3,
  },
  stepText: {
    fontFamily: fonts.display,
    fontSize: fontSizes.xs,
    color: colors.white,
  },
  stepTextCompact: {
    fontSize: 10,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
  },
  recommendedLabel: {
    fontFamily: fonts.heading,
    fontSize: fontSizes.sm,
    marginBottom: 2,
  },
  recommendedLabelCompact: {
    fontSize: fontSizes.xs,
    marginBottom: 0,
  },
  title: {
    fontFamily: fonts.heading,
    fontSize: fontSizes.md,
    color: colors.text,
    marginBottom: 2,
  },
  titleCompact: {
    fontSize: fontSizes.md,
    marginBottom: 0,
  },
  description: {
    fontFamily: fonts.bodyRegular,
    fontSize: fontSizes.sm,
    color: colors.textSoft,
    marginBottom: spacing.sm,
  },
  progressWrap: {
    marginTop: 4,
  },
  lockedRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 2,
  },
  lockedText: {
    fontFamily: fonts.bodyRegular,
    fontSize: fontSizes.sm,
    color: colors.textMuted,
  },
});
