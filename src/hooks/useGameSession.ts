import { useCallback, useMemo, useState } from 'react';

import { calculateStars, isAnswerCorrect } from '@/utils/scoring';

interface UseGameSessionOptions<T extends { id: string; correctAnswer: string }> {
  questions: T[];
}

export function useGameSession<T extends { id: string; correctAnswer: string }>({
  questions,
}: UseGameSessionOptions<T>) {
  const [index, setIndex] = useState(0);
  const [locked, setLocked] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [attemptedCurrent, setAttemptedCurrent] = useState(false);
  const [correctFirstTry, setCorrectFirstTry] = useState(0);
  const [mistakes, setMistakes] = useState(0);
  const [completed, setCompleted] = useState(false);

  const totalQuestions = questions.length;
  const currentQuestion = questions[index] ?? null;
  const progressCurrent = completed
    ? totalQuestions
    : Math.min(index + 1, totalQuestions);

  const starsEarned = useMemo(
    () =>
      calculateStars({
        totalQuestions,
        correctFirstTry,
        mistakes,
      }),
    [totalQuestions, correctFirstTry, mistakes],
  );

  const answer = useCallback(
    (value: string) => {
      if (!currentQuestion || locked || completed) {
        return { accepted: false as const };
      }

      const correct = isAnswerCorrect(value, currentQuestion.correctAnswer);
      const firstAttempt = !attemptedCurrent;

      setSelectedAnswer(value);
      setIsCorrect(correct);
      setLocked(true);

      if (correct) {
        if (firstAttempt) {
          setCorrectFirstTry((count) => count + 1);
        }
      } else {
        setMistakes((count) => count + 1);
        setAttemptedCurrent(true);
      }

      return { accepted: true as const, correct, firstAttempt };
    },
    [attemptedCurrent, completed, currentQuestion, locked],
  );

  /**
   * Pass `wasCorrect` explicitly when calling from a timer.
   * Relying on `isCorrect` state alone is stale inside setTimeout closures.
   */
  const continueAfterFeedback = useCallback(
    (wasCorrect?: boolean) => {
      const correct = wasCorrect ?? isCorrect === true;

      if (correct) {
        const nextIndex = index + 1;
        if (nextIndex >= totalQuestions) {
          setCompleted(true);
          setLocked(false);
          setSelectedAnswer(null);
          setIsCorrect(null);
          return;
        }

        setIndex(nextIndex);
        setAttemptedCurrent(false);
        setSelectedAnswer(null);
        setIsCorrect(null);
        setLocked(false);
        return;
      }

      // Incorrect: unlock same question for another try.
      setSelectedAnswer(null);
      setIsCorrect(null);
      setLocked(false);
    },
    [index, isCorrect, totalQuestions],
  );

  return {
    questions,
    currentQuestion,
    index,
    progressCurrent,
    totalQuestions,
    locked,
    selectedAnswer,
    isCorrect,
    completed,
    correctFirstTry,
    mistakes,
    starsEarned,
    answer,
    continueAfterFeedback,
  };
}
