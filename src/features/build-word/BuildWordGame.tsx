import { useEffect, useMemo, useRef, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Eraser } from 'lucide-react-native';

import { AudioButton } from '@/components/common/AudioButton';
import { PrimaryButton } from '@/components/common/PrimaryButton';
import { Screen } from '@/components/common/Screen';
import { FeedbackOverlay } from '@/components/game/FeedbackOverlay';
import { GameBody } from '@/components/game/GameBody';
import { GameHeader } from '@/components/game/GameHeader';
import { QuestionCard } from '@/components/game/QuestionCard';
import { WordIllustration } from '@/components/illustrations/WordIllustration';
import { colors } from '@/constants/colors';
import { radii, spacing } from '@/constants/spacing';
import { fonts, fontSizes } from '@/constants/typography';
import { createBuildWordQuestions, type BuildWordQuestion } from '@/data/buildWords';
import { useActivityCompletion } from '@/hooks/useActivityCompletion';
import { useAudio } from '@/hooks/useAudio';
import { useContentLayout } from '@/hooks/useContentLayout';
import { useProgress } from '@/hooks/useProgress';
import { useRoundFeedback } from '@/hooks/useRoundFeedback';
import { scheduleQuestionAutoPlay } from '@/utils/autoPlayAudio';
import { formatAnswerCasing } from '@/utils/formatAnswerCasing';
import { calculateStars } from '@/utils/scoring';

/**
 * Image → arrange pantig in order.
 * Fills auto-check when the last slot is filled; bank stays separated.
 */
export function BuildWordGame() {
  const { speakWord } = useAudio();
  const { progress } = useProgress();
  const { illustrationSize, isLandscape } = useContentLayout();
  const [questions] = useState(() =>
    createBuildWordQuestions(progress.questionsPerRound),
  );
  const [index, setIndex] = useState(0);
  const [filled, setFilled] = useState<string[]>([]);
  const [usedBankIndexes, setUsedBankIndexes] = useState<number[]>([]);
  const [locked, setLocked] = useState(false);
  const [completed, setCompleted] = useState(false);
  const [correctFirstTry, setCorrectFirstTry] = useState(0);
  const [mistakes, setMistakes] = useState(0);
  const [attemptedCurrent, setAttemptedCurrent] = useState(false);
  const lastAutoPlayedId = useRef<string | null>(null);
  const speakWordRef = useRef(speakWord);
  speakWordRef.current = speakWord;

  const current = questions[index] as BuildWordQuestion | undefined;
  const totalQuestions = questions.length;

  const starsEarned = useMemo(
    () =>
      calculateStars({
        totalQuestions,
        correctFirstTry,
        mistakes,
      }),
    [totalQuestions, correctFirstTry, mistakes],
  );

  const { showFeedback, feedbackKind, feedbackMessage, runFeedback } =
    useRoundFeedback();

  useActivityCompletion({
    activityId: 'build-word',
    completed,
    starsEarned,
    totalQuestions,
  });

  useEffect(() => {
    setFilled([]);
    setUsedBankIndexes([]);
    setLocked(false);
    setAttemptedCurrent(false);
  }, [index]);

  // Auto-play the target word each new question; play button stays for replay.
  useEffect(() => {
    if (!current || showFeedback || locked) {
      return;
    }
    if (lastAutoPlayedId.current === current.id) {
      return;
    }

    const questionId = current.id;
    const word = current.word;
    const timer = scheduleQuestionAutoPlay(async () => {
      lastAutoPlayedId.current = questionId;
      return speakWordRef.current(word);
    });

    return () => clearTimeout(timer);
  }, [current, locked, showFeedback]);

  const evaluateBuild = (builtSyllables: string[]) => {
    if (!current || locked || showFeedback) {
      return;
    }
    if (builtSyllables.length !== current.syllables.length) {
      return;
    }

    const correct = builtSyllables.join('') === current.correctAnswer;
    setLocked(true);

    if (correct) {
      if (!attemptedCurrent) {
        setCorrectFirstTry((count) => count + 1);
      }
    } else {
      setMistakes((count) => count + 1);
      setAttemptedCurrent(true);
    }

    runFeedback({
      correct,
      isLastQuestion: index >= totalQuestions - 1,
      continueAfterFeedback: (wasCorrect) => {
        if (wasCorrect) {
          const next = index + 1;
          if (next >= totalQuestions) {
            setCompleted(true);
            return;
          }
          setIndex(next);
          return;
        }

        setFilled([]);
        setUsedBankIndexes([]);
        setLocked(false);
      },
    });
  };

  const handlePickSyllable = (syllable: string, bankIndex: number) => {
    if (!current || locked || showFeedback) {
      return;
    }
    if (usedBankIndexes.includes(bankIndex)) {
      return;
    }
    if (filled.length >= current.syllables.length) {
      return;
    }

    const nextFilled = [...filled, syllable];
    setFilled(nextFilled);
    setUsedBankIndexes((prev) => [...prev, bankIndex]);

    if (nextFilled.length === current.syllables.length) {
      evaluateBuild(nextFilled);
    }
  };

  const handleRemoveFromSlot = (slotIndex: number) => {
    if (locked || showFeedback || filled[slotIndex] == null) {
      return;
    }

    setFilled((prev) => prev.slice(0, slotIndex));
    setUsedBankIndexes((prev) => prev.slice(0, slotIndex));
  };

  const handleClear = () => {
    if (locked || showFeedback) {
      return;
    }
    setFilled([]);
    setUsedBankIndexes([]);
  };

  if (!current) {
    return null;
  }

  const artSize = isLandscape ? Math.min(illustrationSize, 96) : 110;

  return (
    <Screen>
      <GameHeader
        title="Buoin ang Salita"
        current={Math.min(index + 1, totalQuestions)}
        total={totalQuestions}
      />

      <GameBody
        prompt={
          <>
            <QuestionCard prompt="Ayusin ang mga pantig">
              <WordIllustration imageKey={current.imageKey} size={artSize} />
              {feedbackKind === 'correct' ? (
                <Text style={styles.revealedWord}>
                  {formatAnswerCasing(current.word, progress.answerCasing)}
                </Text>
              ) : null}
              <View style={styles.audioRow}>
                <AudioButton
                  onPress={() => {
                    void speakWord(current.word);
                  }}
                />
              </View>
            </QuestionCard>

            <View style={styles.answerZone}>
              <Text style={styles.zoneLabel}>Iyong sagot</Text>
              <View style={styles.slots}>
                {current.syllables.map((_, slotIndex) => {
                  const value = filled[slotIndex];
                  return (
                    <Pressable
                      key={`slot-${slotIndex}`}
                      disabled={value == null || locked || showFeedback}
                      onPress={() => handleRemoveFromSlot(slotIndex)}
                      style={[styles.slot, value != null && styles.slotFilled]}
                    >
                      <Text style={styles.slotText}>
                        {value
                          ? formatAnswerCasing(value, progress.answerCasing)
                          : '·'}
                      </Text>
                    </Pressable>
                  );
                })}
              </View>
            </View>
          </>
        }
        choices={
          <View style={styles.pickerZone}>
            <Text style={styles.zoneLabel}>Pumili ng pantig</Text>
            <View style={styles.bank}>
              {current.bank.map((syllable, bankIndex) => {
                const used = usedBankIndexes.includes(bankIndex);
                return (
                  <Pressable
                    key={`bank-${bankIndex}-${syllable}`}
                    disabled={used || locked || showFeedback}
                    onPress={() => handlePickSyllable(syllable, bankIndex)}
                    style={[styles.bankChip, used && styles.bankUsed]}
                  >
                    <Text style={styles.bankText}>
                      {formatAnswerCasing(syllable, progress.answerCasing)}
                    </Text>
                  </Pressable>
                );
              })}
            </View>

            <PrimaryButton
              label="BURAHIN"
              icon={Eraser}
              onPress={handleClear}
              variant="ghost"
              disabled={locked || showFeedback || filled.length === 0}
            />
          </View>
        }
      />

      <FeedbackOverlay
        visible={showFeedback}
        kind={feedbackKind}
        message={feedbackMessage}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  revealedWord: {
    marginTop: spacing.sm,
    fontFamily: fonts.reading,
    fontSize: fontSizes.xl,
    color: colors.primaryDark,
    letterSpacing: 2,
  },
  audioRow: {
    marginTop: spacing.sm,
  },
  answerZone: {
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.sm,
    borderRadius: radii.lg,
    backgroundColor: colors.card,
    borderWidth: 2,
    borderColor: colors.primarySoft,
    gap: spacing.sm,
    alignItems: 'center',
  },
  zoneLabel: {
    fontFamily: fonts.body,
    fontSize: fontSizes.sm,
    color: colors.textSoft,
    textAlign: 'center',
  },
  slots: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: spacing.sm,
    flexWrap: 'wrap',
  },
  slot: {
    minWidth: 72,
    minHeight: 64,
    borderRadius: radii.md,
    borderWidth: 3,
    borderColor: colors.primary,
    borderStyle: 'dashed',
    backgroundColor: colors.cream,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.sm,
  },
  slotFilled: {
    borderStyle: 'solid',
    backgroundColor: colors.primarySoft,
  },
  slotText: {
    fontFamily: fonts.reading,
    fontSize: fontSizes.xxl,
    color: colors.text,
  },
  pickerZone: {
    gap: spacing.md,
    justifyContent: 'center',
  },
  bank: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: spacing.sm,
  },
  bankChip: {
    minWidth: 80,
    minHeight: 64,
    borderRadius: radii.md,
    backgroundColor: colors.cream,
    borderWidth: 3,
    borderColor: colors.secondary,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.md,
  },
  bankUsed: {
    opacity: 0.35,
  },
  bankText: {
    fontFamily: fonts.reading,
    fontSize: fontSizes.xl,
    color: colors.text,
  },
});
