import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { AudioButton } from '@/components/common/AudioButton';
import { Screen } from '@/components/common/Screen';
import { AnswerOption } from '@/components/game/AnswerOption';
import { FeedbackOverlay } from '@/components/game/FeedbackOverlay';
import { GameHeader } from '@/components/game/GameHeader';
import { QuestionCard } from '@/components/game/QuestionCard';
import { WordIllustration } from '@/components/illustrations/WordIllustration';
import { Mascot } from '@/components/mascot/Mascot';
import { colors } from '@/constants/colors';
import { fonts, fontSizes } from '@/constants/typography';
import { spacing } from '@/constants/spacing';
import { createSentenceQuestions } from '@/data/sentences';
import { useActivityCompletion } from '@/hooks/useActivityCompletion';
import { useAudio } from '@/hooks/useAudio';
import { useGameSession } from '@/hooks/useGameSession';
import { useProgress } from '@/hooks/useProgress';
import { useRoundFeedback } from '@/hooks/useRoundFeedback';
import type { AnswerState } from '@/types/game';

export function SentencesGame() {
  const { speakSentence } = useAudio();
  const { progress } = useProgress();
  const [questions] = useState(() =>
    createSentenceQuestions(progress.questionsPerRound),
  );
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
    activityId: 'sentences',
    completed,
    starsEarned,
    totalQuestions,
  });

  const revealed = isCorrect === true;

  const handleAnswer = (choice: string) => {
    const result = answer(choice);
    if (!result.accepted) {
      return;
    }

    // Correct: praise only — no auto sentence/word readback.
    runFeedback({
      correct: result.correct,
      isLastQuestion: index >= totalQuestions - 1,
      continueAfterFeedback,
    });
  };

  if (!currentQuestion) {
    return null;
  }

  const filledWord = currentQuestion.correctAnswer.toLowerCase();

  return (
    <Screen>
      <GameHeader
        title="Basahin ang Pangungusap"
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
                : 'happy'
          }
          size={80}
          bounce={!locked}
        />

        <QuestionCard prompt="Basahin, tapos piliin">
          <WordIllustration imageKey={currentQuestion.imageKey} size={100} />

          <Text style={styles.sentence}>
            {currentQuestion.prefix}
            {revealed ? (
              <Text style={styles.filledWord}>{filledWord}</Text>
            ) : (
              <Text style={styles.blank}>____</Text>
            )}
            {currentQuestion.suffix}
          </Text>

          <View style={styles.audioRow}>
            <AudioButton
              onPress={() => {
                void speakSentence({
                  audioKey: currentQuestion.audioKey,
                  fullText: currentQuestion.fullText,
                  blankSpeakText: currentQuestion.blankSpeakText,
                  mode: revealed ? 'full' : 'blank',
                });
              }}
            />
          </View>
        </QuestionCard>

        <Text style={styles.helper}>Alin ang tamang salita?</Text>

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
  sentence: {
    marginTop: spacing.sm,
    fontFamily: fonts.heading,
    fontSize: fontSizes.lg,
    color: colors.text,
    textAlign: 'center',
    lineHeight: 34,
  },
  blank: {
    fontFamily: fonts.heading,
    fontSize: fontSizes.lg,
    color: colors.secondary,
    letterSpacing: 2,
  },
  filledWord: {
    fontFamily: fonts.heading,
    fontSize: fontSizes.lg,
    color: colors.primary,
  },
  audioRow: {
    marginTop: spacing.sm,
  },
  helper: {
    fontFamily: fonts.bodyRegular,
    fontSize: fontSizes.md,
    color: colors.textSoft,
    textAlign: 'center',
  },
  choices: {
    marginTop: spacing.xs,
  },
});
