import { useMemo, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { AudioButton } from '@/components/common/AudioButton';
import { PrimaryButton } from '@/components/common/PrimaryButton';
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
import { stories } from '@/data/stories';
import { useActivityCompletion } from '@/hooks/useActivityCompletion';
import { useAudio } from '@/hooks/useAudio';
import { useRoundFeedback } from '@/hooks/useRoundFeedback';
import { shuffle } from '@/utils/shuffle';
import type { AnswerState } from '@/types/game';

export function StoriesGame() {
  const { speak, speakWord } = useAudio();
  const [story] = useState(() => stories[0]);
  const [pageIndex, setPageIndex] = useState(0);
  const [showQuestion, setShowQuestion] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [locked, setLocked] = useState(false);
  const [completed, setCompleted] = useState(false);
  const [starsEarned, setStarsEarned] = useState(1);

  const choices = useMemo(
    () => shuffle(story.question.choices),
    [story.question.choices],
  );

  const { showFeedback, feedbackKind, feedbackMessage, runFeedback } =
    useRoundFeedback();

  useActivityCompletion({
    activityId: 'stories',
    completed,
    starsEarned,
    totalQuestions: 1,
  });

  const page = story.pages[pageIndex];
  const totalSteps = story.pages.length + 1;
  const progressCurrent = showQuestion ? totalSteps : pageIndex + 1;

  const handleAnswer = (choice: string) => {
    if (locked || showFeedback) {
      return;
    }

    const correct = choice === story.question.correctAnswer;
    setSelectedAnswer(choice);
    setIsCorrect(correct);
    setLocked(true);
    setStarsEarned(correct ? 2 : 1);

    runFeedback({
      correct,
      isLastQuestion: true,
      continueAfterFeedback: (wasCorrect) => {
        if (wasCorrect) {
          setCompleted(true);
          return;
        }
        setSelectedAnswer(null);
        setIsCorrect(null);
        setLocked(false);
      },
    });
  };

  return (
    <Screen>
      <GameHeader
        title={story.title}
        current={progressCurrent}
        total={totalSteps}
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

        {!showQuestion && page ? (
          <>
            <QuestionCard>
              <WordIllustration imageKey={page.imageKey} size={130} />
              <Text style={styles.pageText}>{page.text}</Text>
              <View style={styles.audioRow}>
                <AudioButton
                  onPress={() => {
                    void speak(page.text);
                  }}
                />
              </View>
            </QuestionCard>

            <View style={styles.nav}>
              <PrimaryButton
                label="BUMALIK"
                variant="ghost"
                disabled={pageIndex === 0}
                onPress={() => setPageIndex((value) => Math.max(0, value - 1))}
              />
              <PrimaryButton
                label={
                  pageIndex >= story.pages.length - 1 ? 'TANONG NA' : 'SUNOD'
                }
                variant="secondary"
                onPress={() => {
                  if (pageIndex >= story.pages.length - 1) {
                    setShowQuestion(true);
                    return;
                  }
                  setPageIndex((value) => value + 1);
                }}
              />
            </View>
          </>
        ) : (
          <>
            <QuestionCard prompt={story.question.prompt}>
              <Text style={styles.helper}>Piliin ang tamang sagot</Text>
            </QuestionCard>

            <View style={styles.choices}>
              {choices.map((choice) => {
                let state: AnswerState = 'idle';
                if (selectedAnswer === choice) {
                  state = isCorrect ? 'correct' : 'incorrect';
                }

                return (
                  <AnswerOption
                    key={choice}
                    label={choice}
                    state={state}
                    disabled={locked || showFeedback}
                    onPress={() => handleAnswer(choice)}
                  />
                );
              })}
            </View>
          </>
        )}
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
  pageText: {
    marginTop: spacing.md,
    fontFamily: fonts.heading,
    fontSize: fontSizes.xl,
    color: colors.text,
    textAlign: 'center',
    lineHeight: 34,
  },
  audioRow: {
    marginTop: spacing.sm,
  },
  nav: {
    gap: spacing.sm,
    marginTop: 'auto',
  },
  helper: {
    fontFamily: fonts.bodyRegular,
    fontSize: fontSizes.md,
    color: colors.textSoft,
    textAlign: 'center',
  },
  choices: {
    marginTop: spacing.sm,
  },
});
