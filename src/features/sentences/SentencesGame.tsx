import { useEffect, useRef, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { AudioButton } from '@/components/common/AudioButton';
import { Screen } from '@/components/common/Screen';
import { AnswerOption } from '@/components/game/AnswerOption';
import { FeedbackOverlay } from '@/components/game/FeedbackOverlay';
import { GameBody } from '@/components/game/GameBody';
import { GameHeader } from '@/components/game/GameHeader';
import { QuestionCard } from '@/components/game/QuestionCard';
import { WordIllustration } from '@/components/illustrations/WordIllustration';
import { colors } from '@/constants/colors';
import { fonts, fontSizes } from '@/constants/typography';
import { spacing } from '@/constants/spacing';
import { createSentenceQuestions } from '@/data/sentences';
import { useActivityCompletion } from '@/hooks/useActivityCompletion';
import { useAudio } from '@/hooks/useAudio';
import { useContentLayout } from '@/hooks/useContentLayout';
import { useGameSession } from '@/hooks/useGameSession';
import { useProgress } from '@/hooks/useProgress';
import { useRoundFeedback } from '@/hooks/useRoundFeedback';
import type { AnswerState } from '@/types/game';
import { scheduleQuestionAutoPlay } from '@/utils/autoPlayAudio';
import { formatAnswerCasing } from '@/utils/formatAnswerCasing';

export function SentencesGame() {
  const { speakSentence } = useAudio();
  const { progress } = useProgress();
  const { illustrationSize, isLandscape } = useContentLayout();
  const [questions] = useState(() =>
    createSentenceQuestions(progress.questionsPerRound),
  );
  const lastAutoPlayedId = useRef<string | null>(null);
  const speakSentenceRef = useRef(speakSentence);
  speakSentenceRef.current = speakSentence;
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

  // Auto-play blank sentence (pause at ____); play button stays for replay.
  useEffect(() => {
    if (!currentQuestion || showFeedback || locked) {
      return;
    }
    if (lastAutoPlayedId.current === currentQuestion.id) {
      return;
    }

    const questionId = currentQuestion.id;
    const payload = {
      audioKey: currentQuestion.audioKey,
      fullText: currentQuestion.fullText,
      blankSpeakText: currentQuestion.blankSpeakText,
      mode: 'blank' as const,
    };
    const timer = scheduleQuestionAutoPlay(async () => {
      lastAutoPlayedId.current = questionId;
      return speakSentenceRef.current(payload);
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

  const filledWord = formatAnswerCasing(
    currentQuestion.correctAnswer,
    progress.answerCasing,
  );
  const artSize = isLandscape ? Math.min(illustrationSize, 90) : 100;

  return (
    <Screen>
      <GameHeader
        title="Punan ng Salita"
        current={progressCurrent}
        total={totalQuestions}
      />

      <GameBody
        prompt={
          <QuestionCard prompt="Basahin, tapos piliin">
            <WordIllustration imageKey={currentQuestion.imageKey} size={artSize} />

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
        }
        choices={
          <View style={styles.choices}>
            {!isLandscape ? (
              <Text style={styles.helper}>Alin ang tamang salita?</Text>
            ) : null}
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
    marginBottom: spacing.xs,
  },
  choices: {
    gap: spacing.xs,
  },
});
