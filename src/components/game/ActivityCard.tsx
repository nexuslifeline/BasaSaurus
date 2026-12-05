import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { Lock, Star } from 'lucide-react-native';

import { colors } from '@/constants/colors';
import { radii, spacing } from '@/constants/spacing';
import { fonts, fontSizes } from '@/constants/typography';
import { activityIconById } from '@/data/activityIcons';
import type { ActivityDefinition } from '@/types/learning';

const MAX_ACTIVITY_STARS = 3;

interface ActivityCardProps {
  activity: ActivityDefinition;
  onPress: () => void;
  step?: number;
  /** Best stars earned on this activity (0–3). */
  bestStars?: number;
  recommended?: boolean;
  offset?: 'left' | 'right' | 'none';
  /** Tighter layout so all map games can fit on one screen. */
  compact?: boolean;
}

export function ActivityCard({
  activity,
  onPress,
  step,
  bestStars = 0,
  recommended = false,
  offset = 'none',
  compact = false,
}: ActivityCardProps) {
  const isLocked =
    activity.status === 'locked' || activity.status === 'coming-soon';
  const iconSource = activityIconById[activity.id];
  const iconSize = compact ? 52 : 56;
  const filledStars = Math.max(0, Math.min(MAX_ACTIVITY_STARS, bestStars));
  const starSize = compact ? 14 : 16;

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
          { borderColor: activity.accentColor },
        ]}
      >
        <Image
          source={iconSource}
          style={{ width: iconSize, height: iconSize }}
          resizeMode="contain"
          accessibilityIgnoresInvertColors
        />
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
        {!isLocked ? (
          <>
            <Text
              style={[styles.description, compact && styles.descriptionCompact]}
              numberOfLines={compact ? 1 : 2}
            >
              {activity.description}
            </Text>
            <View
              style={styles.starRow}
              accessibilityLabel={`${filledStars} sa ${MAX_ACTIVITY_STARS} bituin`}
            >
              {Array.from({ length: MAX_ACTIVITY_STARS }).map((_, index) => {
                const filled = index < filledStars;
                return (
                  <Star
                    key={`star-${index}`}
                    size={starSize}
                    color={filled ? colors.accent : colors.locked}
                    fill={filled ? colors.accent : 'transparent'}
                    strokeWidth={2.5}
                  />
                );
              })}
            </View>
          </>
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
    paddingVertical: 12,
    paddingHorizontal: spacing.md,
    marginBottom: 0,
    minHeight: 88,
  },
  cardFull: {
    width: '100%',
  },
  cardPath: {
    width: '97%',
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
    backgroundColor: colors.cream,
    borderWidth: 2.5,
    // Keep visible so the step badge can hang outside the tile.
    overflow: 'visible',
  },
  iconWrapCompact: {
    width: 60,
    height: 60,
    borderRadius: radii.md,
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
    minWidth: 20,
    height: 20,
    borderRadius: 10,
    top: -5,
    left: -5,
    paddingHorizontal: 4,
  },
  stepText: {
    fontFamily: fonts.display,
    fontSize: fontSizes.xs,
    color: colors.white,
  },
  stepTextCompact: {
    fontSize: fontSizes.xs,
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
    fontSize: fontSizes.lg,
    marginBottom: 0,
  },
  description: {
    fontFamily: fonts.bodyRegular,
    fontSize: fontSizes.sm,
    color: colors.textSoft,
    marginTop: 2,
  },
  descriptionCompact: {
    marginTop: 2,
  },
  starRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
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
