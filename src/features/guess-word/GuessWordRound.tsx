import { useEffect, useRef } from 'react';
import { StyleSheet, View } from 'react-native';
import { useRouter } from 'expo-router';

import { AudioButton } from '@/components/common/AudioButton';
import { Screen } from '@/components/common/Screen';
import { AnswerOption } from '@/components/game/AnswerOption';
import { FeedbackOverlay } from '@/components/game/FeedbackOverlay';
import { GameHeader } from '@/components/game/GameHeader';
import { QuestionCard } from '@/components/game/QuestionCard';
import { WordIllustration } from '@/components/illustrations/WordIllustration';
import { Mascot } from '@/components/mascot/Mascot';
import { spacing } from '@/constants/spacing';
import { getWordLevel } from '@/data/words';
import { useAudio } from '@/hooks/useAudio';
import { useGameSession } from '@/hooks/useGameSession';
import { useProgress } from '@/hooks/useProgress';
import { useRoundFeedback } from '@/hooks/useRoundFeedback';
import type { AnswerState } from '@/types/game';
import type { WordLevelId, WordQuestion } from '@/types/learning';

interface GuessWordRoundProps {
  levelId: WordLevelId;
  questions: WordQuestion[];
}

export function GuessWordRound({ levelId, questions }: GuessWordRoundProps) {
  const router = useRouter();
  const { speak, stop } = useAudio();
  const { recordGuessWordLevelCompletion } = useProgress();
  const savedRef = useRef(false);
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

  useEffect(() => {
    return () => {
      void stop();
    };
  }, [stop]);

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

        <QuestionCard prompt="Anong pangalan nito?">
          <WordIllustration imageKey={currentQuestion.imageKey} size={140} />
          <View style={styles.audioRow}>
            <AudioButton
              onPress={() => {
                void speak('Anong pangalan nito?');
              }}
            />
          </View>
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
  audioRow: {
    marginTop: spacing.md,
  },
  choices: {
    marginTop: spacing.sm,
  },
});
