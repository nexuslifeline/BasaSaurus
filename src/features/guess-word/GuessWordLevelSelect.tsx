import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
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
import { useContentLayout } from '@/hooks/useContentLayout';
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
  const { isLandscape, introMascotSize } = useContentLayout();

  return (
    <Screen>
      <View style={styles.topBar}>
        <IconButton
          icon={ArrowLeft}
          onPress={() => safeGoBack(router, '/map')}
          accessibilityLabel="Bumalik sa mapa"
        />
        <Text style={styles.topTitle}>Hulaan ang Salita</Text>
        <View style={styles.topSpacer} />
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={[styles.hero, isLandscape && styles.heroLandscape]}>
          <Mascot
            expression="excited"
            size={isLandscape ? Math.min(introMascotSize, 100) : 120}
          />
          <View style={styles.heroCopy}>
            <Text style={styles.heading}>Pumili ng antas</Text>
            <Text style={styles.subheading}>
              {progress.questionsPerRound} tanong bawat laro
            </Text>
          </View>
        </View>

        <View style={[styles.list, isLandscape && styles.listLandscape]}>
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
                  isLandscape && styles.cardLandscape,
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
      </ScrollView>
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
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: spacing.lg,
    gap: spacing.md,
  },
  hero: {
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  heroLandscape: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: spacing.md,
  },
  heroCopy: {
    alignItems: 'center',
    justifyContent: 'center',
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
    gap: spacing.sm,
  },
  listLandscape: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  card: {
    backgroundColor: colors.card,
    borderRadius: radii.lg,
    borderWidth: 3,
    borderColor: colors.primarySoft,
    padding: spacing.md,
  },
  cardLandscape: {
    width: '48%',
    flexGrow: 1,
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
