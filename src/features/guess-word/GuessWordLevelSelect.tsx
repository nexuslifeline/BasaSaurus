import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { ArrowLeft, Lock, RotateCcw, Star } from 'lucide-react-native';

import { IconButton } from '@/components/common/IconButton';
import { PrimaryButton } from '@/components/common/PrimaryButton';
import { Screen } from '@/components/common/Screen';
import { Mascot } from '@/components/mascot/Mascot';
import { colors } from '@/constants/colors';
import { radii, spacing } from '@/constants/spacing';
import { fonts, fontSizes } from '@/constants/typography';
import { wordLevels } from '@/data/words';
import { useProgress } from '@/hooks/useProgress';
import { isGuessWordLevelUnlocked } from '@/services/progressService';
import type { WordLevelId } from '@/types/learning';
import { safeGoBack } from '@/utils/navigation';

interface GuessWordLevelSelectProps {
  onSelectLevel: (levelId: WordLevelId) => void;
}

export function GuessWordLevelSelect({ onSelectLevel }: GuessWordLevelSelectProps) {
  const router = useRouter();
  const { progress } = useProgress();

  return (
    <Screen>
      <View style={styles.topBar}>
        <IconButton
          icon={ArrowLeft}
          onPress={() => safeGoBack(router, '/map')}
          accessibilityLabel="Bumalik"
        />
        <Text style={styles.topTitle}>Hulaan ang Salita</Text>
        <View style={styles.topSpacer} />
      </View>

      <View style={styles.hero}>
        <Mascot expression="excited" size={120} />
        <Text style={styles.heading}>Pumili ng antas</Text>
        <Text style={styles.subheading}>
          {progress.questionsPerRound} tanong bawat laro
        </Text>
      </View>

      <View style={styles.list}>
        {wordLevels.map((level) => {
          const unlocked = isGuessWordLevelUnlocked(progress, level.id);
          const levelProgress = progress.guessWordLevels[String(level.id)];
          const bestStars = levelProgress?.bestStars ?? 0;

          return (
            <Pressable
              key={level.id}
              disabled={!unlocked}
              onPress={() => onSelectLevel(level.id)}
              style={({ pressed }) => [
                styles.card,
                !unlocked && styles.lockedCard,
                pressed && unlocked && styles.pressed,
              ]}
            >
              <View style={styles.cardTop}>
                <Text style={styles.levelBadge}>{level.subtitle}</Text>
                {!unlocked ? <Lock size={20} color={colors.textMuted} /> : null}
              </View>
              <Text style={styles.cardTitle}>{level.title}</Text>
              <Text style={styles.cardDescription}>{level.description}</Text>
              <View style={styles.cardMeta}>
                <Text style={styles.metaText}>{level.words.length} salita</Text>
                {unlocked ? (
                  <View style={styles.starsRow}>
                    {Array.from({ length: 3 }).map((_, index) => (
                      <Star
                        key={`${level.id}-star-${index}`}
                        size={18}
                        color={index < bestStars ? colors.accent : colors.locked}
                        fill={index < bestStars ? colors.accent : 'transparent'}
                      />
                    ))}
                  </View>
                ) : (
                  <Text style={styles.lockedText}>Tapusin muna ang nauna</Text>
                )}
              </View>
            </Pressable>
          );
        })}
      </View>

      {progress.unlockedGuessWordLevel > 1 ? (
        <PrimaryButton
          label="ULITIN ANG ANTAS 1"
          icon={RotateCcw}
          onPress={() => onSelectLevel(1)}
          variant="ghost"
        />
      ) : null}
    </Screen>
  );
}

const styles = StyleSheet.create({
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.sm,
  },
  topTitle: {
    fontFamily: fonts.display,
    fontSize: fontSizes.xl,
    color: colors.text,
  },
  topSpacer: {
    width: 52,
  },
  hero: {
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  heading: {
    fontFamily: fonts.display,
    fontSize: fontSizes.xl,
    color: colors.text,
  },
  subheading: {
    fontFamily: fonts.bodyRegular,
    fontSize: fontSizes.md,
    color: colors.textSoft,
  },
  list: {
    flex: 1,
    gap: spacing.sm,
  },
  card: {
    backgroundColor: colors.card,
    borderRadius: radii.lg,
    borderWidth: 3,
    borderColor: colors.primarySoft,
    padding: spacing.md,
  },
  lockedCard: {
    opacity: 0.7,
    borderColor: colors.locked,
  },
  pressed: {
    transform: [{ scale: 0.98 }],
  },
  cardTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.xs,
  },
  levelBadge: {
    fontFamily: fonts.heading,
    fontSize: fontSizes.sm,
    color: colors.primaryDark,
  },
  cardTitle: {
    fontFamily: fonts.display,
    fontSize: fontSizes.lg,
    color: colors.text,
  },
  cardDescription: {
    fontFamily: fonts.bodyRegular,
    fontSize: fontSizes.sm,
    color: colors.textSoft,
    marginTop: 2,
    marginBottom: spacing.sm,
  },
  cardMeta: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  metaText: {
    fontFamily: fonts.bodyRegular,
    fontSize: fontSizes.sm,
    color: colors.textMuted,
  },
  starsRow: {
    flexDirection: 'row',
    gap: 4,
  },
  lockedText: {
    fontFamily: fonts.bodyRegular,
    fontSize: fontSizes.sm,
    color: colors.textMuted,
  },
});
