import { useEffect, useRef, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Volume2 } from 'lucide-react-native';

import { Screen } from '@/components/common/Screen';
import { AnswerOption } from '@/components/game/AnswerOption';
import { FeedbackOverlay } from '@/components/game/FeedbackOverlay';
import { GameHeader } from '@/components/game/GameHeader';
import { QuestionCard } from '@/components/game/QuestionCard';
import { Mascot } from '@/components/mascot/Mascot';
import { colors } from '@/constants/colors';
import { fonts, fontSizes } from '@/constants/typography';
import { radii, spacing } from '@/constants/spacing';
import { createSyllableQuestions } from '@/data/syllables';
import { useActivityCompletion } from '@/hooks/useActivityCompletion';
import { useAudio } from '@/hooks/useAudio';
import { useGameSession } from '@/hooks/useGameSession';
import { useProgress } from '@/hooks/useProgress';
import { useRoundFeedback } from '@/hooks/useRoundFeedback';
import type { AnswerState } from '@/types/game';

/**
 * Audio → written syllable matching.
 * The target syllable is NEVER shown as text in the question area.
 */
export function SyllablesGame() {
  const { speakSyllable } = useAudio();
  const { progress } = useProgress();
  const [questions] = useState(() =>
    createSyllableQuestions(progress.questionsPerRound),
  );
  const lastAutoPlayedId = useRef<string | null>(null);

  const {
    currentQuestion,
    progressCurrent,
    totalQuestions,
    locked,
    selectedAnswer,
    isCorrect,
    completed,
    starsEarned,
    index,
    answer,
    continueAfterFeedback,
  } = useGameSession({ questions });

  const { showFeedback, feedbackKind, feedbackMessage, runFeedback } =
    useRoundFeedback();

  useActivityCompletion({
    activityId: 'syllables',
    completed,
    starsEarned,
    totalQuestions,
  });

  // Auto-play the syllable once when each new question appears.
  useEffect(() => {
    if (!currentQuestion || showFeedback || locked) {
      return;
    }
    if (lastAutoPlayedId.current === currentQuestion.id) {
      return;
    }

    lastAutoPlayedId.current = currentQuestion.id;
    const timer = setTimeout(() => {
      void speakSyllable(currentQuestion.syllable);
    }, 350);

    return () => clearTimeout(timer);
  }, [currentQuestion, locked, showFeedback, speakSyllable]);

  const handleAnswer = (choice: string) => {
    const result = answer(choice);
    if (!result.accepted) {
      return;
    }

    runFeedback({
      correct: result.correct,
      isLastQuestion: index >= totalQuestions - 1,
      continueAfterFeedback,
    });
  };

  if (!currentQuestion) {
    return null;
  }

  return (
    <Screen>
      <GameHeader
        title="Kilalanin ang Pantig"
        current={progressCurrent}
        total={totalQuestions}
      />

      <View style={styles.body}>
        <Mascot
          expression={
            isCorrect === true
              ? 'celebrating'
              : isCorrect === false
                ? 'encouraging'
                : 'thinking'
          }
          size={90}
          bounce={!locked}
        />

        <QuestionCard prompt="Pakinggan, tapos piliin">
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Pakinggan muli ang pantig"
            disabled={showFeedback}
            onPress={() => {
              void speakSyllable(currentQuestion.syllable);
            }}
            style={({ pressed }) => [
              styles.bigAudio,
              pressed && styles.bigAudioPressed,
            ]}
          >
            <Volume2 color={colors.white} size={52} strokeWidth={2.5} />
            <Text style={styles.bigAudioLabel}>Pakinggan</Text>
          </Pressable>
          <Text style={styles.hint}>Pindutin ulit kung gusto mong marinig</Text>
        </QuestionCard>

        <View style={styles.choices}>
          {currentQuestion.choices.map((choice) => {
            let state: AnswerState = 'idle';
            if (selectedAnswer === choice) {
              state = isCorrect ? 'correct' : 'incorrect';
            }

            return (
              <AnswerOption
                key={`${currentQuestion.id}-${choice}`}
                label={choice}
                state={state}
                disabled={locked || showFeedback}
                onPress={() => handleAnswer(choice)}
              />
            );
          })}
        </View>
      </View>

      <FeedbackOverlay
        visible={showFeedback}
        kind={feedbackKind}
        message={feedbackMessage}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  body: {
    flex: 1,
    gap: spacing.sm,
  },
  bigAudio: {
    width: 148,
    height: 148,
    borderRadius: radii.xl,
    backgroundColor: colors.secondary,
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    borderBottomWidth: 6,
    borderBottomColor: colors.secondaryDark,
  },
  bigAudioPressed: {
    transform: [{ translateY: 3 }],
    borderBottomWidth: 3,
  },
  bigAudioLabel: {
    fontFamily: fonts.heading,
    fontSize: fontSizes.md,
    color: colors.white,
  },
  hint: {
    marginTop: spacing.md,
    fontFamily: fonts.bodyRegular,
    fontSize: fontSizes.sm,
    color: colors.textMuted,
    textAlign: 'center',
  },
  choices: {
    marginTop: spacing.sm,
  },
});
