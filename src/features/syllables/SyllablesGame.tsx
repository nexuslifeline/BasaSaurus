import { useEffect, useRef, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Volume2 } from 'lucide-react-native';

import { Screen } from '@/components/common/Screen';
import { AnswerOption } from '@/components/game/AnswerOption';
import { FeedbackOverlay } from '@/components/game/FeedbackOverlay';
import { GameBody } from '@/components/game/GameBody';
import { GameHeader } from '@/components/game/GameHeader';
import { QuestionCard } from '@/components/game/QuestionCard';
import { colors } from '@/constants/colors';
import { fonts, fontSizes } from '@/constants/typography';
import { radii, spacing } from '@/constants/spacing';
import { createSyllableQuestions } from '@/data/syllables';
import { useActivityCompletion } from '@/hooks/useActivityCompletion';
import { useAudio } from '@/hooks/useAudio';
import { useContentLayout } from '@/hooks/useContentLayout';
import { useGameSession } from '@/hooks/useGameSession';
import { useProgress } from '@/hooks/useProgress';
import { useRoundFeedback } from '@/hooks/useRoundFeedback';
import type { AnswerState } from '@/types/game';
import { scheduleQuestionAutoPlay } from '@/utils/autoPlayAudio';

/**
 * Audio → written syllable matching.
 * The target syllable is NEVER shown as text in the question area.
 */
export function SyllablesGame() {
  const { speakSyllable } = useAudio();
  const { progress } = useProgress();
  const { isLandscape } = useContentLayout();
  const [questions] = useState(() =>
    createSyllableQuestions(progress.questionsPerRound),
  );
  const lastAutoPlayedId = useRef<string | null>(null);
  const speakSyllableRef = useRef(speakSyllable);
  speakSyllableRef.current = speakSyllable;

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

  useEffect(() => {
    if (!currentQuestion || showFeedback || locked) {
      return;
    }
    if (lastAutoPlayedId.current === currentQuestion.id) {
      return;
    }

    const questionId = currentQuestion.id;
    const syllable = currentQuestion.syllable;
    // Mark only when the timer fires so effect re-runs can reschedule cleanly
    // instead of skipping forever or double-speaking and cutting the first pantig.
    const timer = scheduleQuestionAutoPlay(async () => {
      lastAutoPlayedId.current = questionId;
      return speakSyllableRef.current(syllable);
    });

    return () => clearTimeout(timer);
  }, [currentQuestion, locked, showFeedback]);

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

      <GameBody
        prompt={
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
                isLandscape && styles.bigAudioLandscape,
                pressed && styles.bigAudioPressed,
              ]}
            >
              <Volume2
                color={colors.white}
                size={isLandscape ? 36 : 52}
                strokeWidth={2.5}
              />
              <Text style={styles.bigAudioLabel}>Pakinggan</Text>
            </Pressable>
            {!isLandscape ? (
              <Text style={styles.hint}>Pindutin ulit kung gusto mong marinig</Text>
            ) : null}
          </QuestionCard>
        }
        choices={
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
  bigAudioLandscape: {
    width: 112,
    height: 112,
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
    gap: spacing.xs,
  },
});
