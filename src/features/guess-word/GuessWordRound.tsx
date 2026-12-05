import { useEffect, useRef } from 'react';
import { StyleSheet, View } from 'react-native';
import { useRouter } from 'expo-router';

import { AudioButton } from '@/components/common/AudioButton';
import { Screen } from '@/components/common/Screen';
import { AnswerOption } from '@/components/game/AnswerOption';
import { FeedbackOverlay } from '@/components/game/FeedbackOverlay';
import { GameBody } from '@/components/game/GameBody';
import { GameHeader } from '@/components/game/GameHeader';
import { QuestionCard } from '@/components/game/QuestionCard';
import { WordIllustration } from '@/components/illustrations/WordIllustration';
import { spacing } from '@/constants/spacing';
import { getWordLevel } from '@/data/words';
import { useAudio } from '@/hooks/useAudio';
import { useContentLayout } from '@/hooks/useContentLayout';
import { useGameSession } from '@/hooks/useGameSession';
import { useProgress } from '@/hooks/useProgress';
import { useRoundFeedback } from '@/hooks/useRoundFeedback';
import type { AnswerState } from '@/types/game';
import type { WordLevelId, WordQuestion } from '@/types/learning';
import { scheduleQuestionAutoPlay } from '@/utils/autoPlayAudio';

interface GuessWordRoundProps {
  levelId: WordLevelId;
  questions: WordQuestion[];
}

const GUESS_WORD_PROMPT = 'Anong pangalan nito?';

export function GuessWordRound({ levelId, questions }: GuessWordRoundProps) {
  const router = useRouter();
  const { speak } = useAudio();
  const { recordGuessWordLevelCompletion } = useProgress();
  const { illustrationSize } = useContentLayout();
  const savedRef = useRef(false);
  const lastAutoPlayedId = useRef<string | null>(null);
  const speakRef = useRef(speak);
  speakRef.current = speak;
  const level = getWordLevel(levelId);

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

  // Auto-play the question prompt each round; never speak the answer word.
  // speak() resolves to assets/audio/prompts/anong-pangalan-nito.mp3.
  // Unmount stop is owned by useRoundFeedback (avoid a second stop racing auto-play).
  useEffect(() => {
    if (!currentQuestion || showFeedback || locked) {
      return;
    }
    if (lastAutoPlayedId.current === currentQuestion.id) {
      return;
    }

    const questionId = currentQuestion.id;
    const timer = scheduleQuestionAutoPlay(async () => {
      lastAutoPlayedId.current = questionId;
      return speakRef.current(GUESS_WORD_PROMPT);
    });

    return () => clearTimeout(timer);
  }, [currentQuestion, locked, showFeedback]);

  useEffect(() => {
    if (!completed || savedRef.current) {
      return;
    }

    savedRef.current = true;
    void (async () => {
      await recordGuessWordLevelCompletion(levelId, starsEarned, totalQuestions);
      router.replace({
        pathname: '/result',
        params: {
          activity: 'guess-word',
          stars: String(starsEarned),
          level: String(levelId),
        },
      });
    })();
  }, [
    completed,
    levelId,
    recordGuessWordLevelCompletion,
    router,
    starsEarned,
    totalQuestions,
  ]);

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
        title={level.subtitle}
        current={progressCurrent}
        total={totalQuestions}
      />

      <GameBody
        prompt={
          <QuestionCard prompt={GUESS_WORD_PROMPT}>
            <WordIllustration
              imageKey={currentQuestion.imageKey}
              size={illustrationSize}
            />
            <View style={styles.audioRow}>
              <AudioButton
                onPress={() => {
                  void speak(GUESS_WORD_PROMPT);
                }}
              />
            </View>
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
  audioRow: {
    marginTop: spacing.md,
  },
  choices: {
    gap: spacing.xs,
  },
});
