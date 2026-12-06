import { useEffect, useRef, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Check, X } from 'lucide-react-native';

import { AudioButton } from '@/components/common/AudioButton';
import { Screen } from '@/components/common/Screen';
import { FeedbackOverlay } from '@/components/game/FeedbackOverlay';
import { GameBody } from '@/components/game/GameBody';
import { GameHeader } from '@/components/game/GameHeader';
import { QuestionCard } from '@/components/game/QuestionCard';
import { WordIllustration } from '@/components/illustrations/WordIllustration';
import { colors } from '@/constants/colors';
import { radii, spacing } from '@/constants/spacing';
import { fonts, fontSizes } from '@/constants/typography';
import { createFindPictureQuestions } from '@/data/findPictures';
import { useActivityCompletion } from '@/hooks/useActivityCompletion';
import { useAudio } from '@/hooks/useAudio';
import { useContentLayout } from '@/hooks/useContentLayout';
import { useGameSession } from '@/hooks/useGameSession';
import { useProgress } from '@/hooks/useProgress';
import { useRoundFeedback } from '@/hooks/useRoundFeedback';
import { scheduleQuestionAutoPlay } from '@/utils/autoPlayAudio';
import { formatAnswerCasing } from '@/utils/formatAnswerCasing';

export function FindPictureGame() {
  const { speakWord } = useAudio();
  const { progress } = useProgress();
  const { isLandscape } = useContentLayout();
  const [questions] = useState(() =>
    createFindPictureQuestions(progress.questionsPerRound),
  );
  const lastAutoPlayedId = useRef<string | null>(null);
  const speakWordRef = useRef(speakWord);
  speakWordRef.current = speakWord;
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
    activityId: 'find-picture',
    completed,
    starsEarned,
    totalQuestions,
  });

  // Auto-play the word each new question; play button stays for replay.
  useEffect(() => {
    if (!currentQuestion || showFeedback || locked) {
      return;
    }
    if (lastAutoPlayedId.current === currentQuestion.id) {
      return;
    }

    const questionId = currentQuestion.id;
    const word = currentQuestion.word;
    const timer = scheduleQuestionAutoPlay(async () => {
      lastAutoPlayedId.current = questionId;
      return speakWordRef.current(word);
    });

    return () => clearTimeout(timer);
  }, [currentQuestion, locked, showFeedback]);

  const handleAnswer = (imageKey: string) => {
    const result = answer(imageKey);
    if (!result.accepted || !currentQuestion) {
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

  const thumbSize = isLandscape ? 72 : 88;

  return (
    <Screen>
      <GameHeader
        title="Hanapin ang Larawan"
        current={progressCurrent}
        total={totalQuestions}
      />

      <GameBody
        prompt={
          <QuestionCard prompt="Alin ang larawan nito?">
            <Text style={[styles.word, isLandscape && styles.wordLandscape]}>
              {formatAnswerCasing(
                currentQuestion.word,
                progress.answerCasing,
              )}
            </Text>
            <View style={styles.audioRow}>
              <AudioButton
                onPress={() => {
                  void speakWord(currentQuestion.word);
                }}
              />
            </View>
          </QuestionCard>
        }
        choices={
          <View style={styles.grid}>
            {currentQuestion.imageChoices.map((imageKey) => {
              const selected = selectedAnswer === imageKey;
              const state =
                selected && isCorrect === true
                  ? 'correct'
                  : selected && isCorrect === false
                    ? 'incorrect'
                    : 'idle';

              return (
                <Pressable
                  key={`${currentQuestion.id}-${imageKey}`}
                  disabled={locked || showFeedback}
                  onPress={() => handleAnswer(imageKey)}
                  style={[
                    styles.choice,
                    state === 'correct' && styles.choiceCorrect,
                    state === 'incorrect' && styles.choiceIncorrect,
                  ]}
                >
                  <WordIllustration imageKey={imageKey} size={thumbSize} />
                  {state === 'correct' ? (
                    <View style={[styles.badge, styles.badgeCorrect]}>
                      <Check color={colors.white} size={18} strokeWidth={3} />
                    </View>
                  ) : null}
                  {state === 'incorrect' ? (
                    <View style={[styles.badge, styles.badgeIncorrect]}>
                      <X color={colors.white} size={18} strokeWidth={3} />
                    </View>
                  ) : null}
                </Pressable>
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
  word: {
    fontFamily: fonts.reading,
    fontSize: fontSizes.word,
    color: colors.text,
    letterSpacing: 2,
  },
  wordLandscape: {
    fontSize: fontSizes.xxl,
  },
  audioRow: {
    marginTop: spacing.sm,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: spacing.sm,
  },
  choice: {
    borderRadius: radii.lg,
    borderWidth: 3,
    borderColor: colors.creamDark,
    backgroundColor: colors.card,
    padding: spacing.xs,
  },
  choiceCorrect: {
    borderColor: colors.primary,
    backgroundColor: colors.primarySoft,
  },
  choiceIncorrect: {
    borderColor: colors.secondary,
    backgroundColor: '#FFE8D6',
  },
  badge: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeCorrect: {
    backgroundColor: colors.primary,
  },
  badgeIncorrect: {
    backgroundColor: colors.secondary,
  },
});
