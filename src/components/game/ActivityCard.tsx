import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Lock } from 'lucide-react-native';

import { ProgressBar } from '@/components/common/ProgressBar';
import { colors } from '@/constants/colors';
import { radii, spacing } from '@/constants/spacing';
import { fonts, fontSizes } from '@/constants/typography';
import type { ActivityDefinition } from '@/types/learning';

interface ActivityCardProps {
  activity: ActivityDefinition;
  progress: number;
  onPress: () => void;
}

const ICON_GLYPH: Record<string, string> = {
  syllables: 'Aa',
  'build-word': 'Pu+',
  'guess-word': '??',
  'find-picture': '◉',
  sentences: '—',
  stories: '♪',
};

export function ActivityCard({ activity, progress, onPress }: ActivityCardProps) {
  const isLocked =
    activity.status === 'locked' || activity.status === 'coming-soon';

  return (
    <Pressable
      accessibilityRole="button"
      disabled={isLocked && activity.status === 'locked'}
      onPress={onPress}
      style={({ pressed }) => [
        styles.card,
        { borderColor: activity.accentColor, opacity: pressed ? 0.92 : 1 },
        isLocked && styles.lockedCard,
      ]}
    >
      <View style={[styles.iconWrap, { backgroundColor: activity.accentColor }]}>
        <Text style={styles.iconText}>{ICON_GLYPH[activity.id] ?? '★'}</Text>
      </View>

      <View style={styles.content}>
        <Text style={styles.title}>{activity.title}</Text>
        <Text style={styles.description}>{activity.description}</Text>
        {!isLocked ? (
          <View style={styles.progressWrap}>
            <ProgressBar progress={progress} color={activity.accentColor} height={10} />
          </View>
        ) : (
          <View style={styles.lockedRow}>
            <Lock size={16} color={colors.textMuted} />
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
    gap: spacing.md,
    backgroundColor: colors.card,
    borderRadius: radii.lg,
    borderWidth: 3,
    padding: spacing.md,
    marginBottom: spacing.md,
    shadowColor: colors.shadow,
    shadowOpacity: 1,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 3,
  },
  lockedCard: {
    opacity: 0.75,
  },
  iconWrap: {
    width: 72,
    height: 72,
    borderRadius: radii.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconText: {
    fontFamily: fonts.display,
    fontSize: fontSizes.xl,
    color: colors.white,
  },
  content: {
    flex: 1,
  },
  title: {
    fontFamily: fonts.heading,
    fontSize: fontSizes.md,
    color: colors.text,
    marginBottom: 2,
  },
  description: {
    fontFamily: fonts.bodyRegular,
    fontSize: fontSizes.sm,
    color: colors.textSoft,
    marginBottom: spacing.sm,
  },
  progressWrap: {
    marginTop: 2,
  },
  lockedRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  lockedText: {
    fontFamily: fonts.bodyRegular,
    fontSize: fontSizes.sm,
    color: colors.textMuted,
  },
});
