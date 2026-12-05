import { useEffect, useRef, useState } from 'react';

import type { FeedbackKind } from '@/components/game/FeedbackOverlay';
import { FEEDBACK_TIMING } from '@/constants/gameplay';
import {
  pickCorrectFeedback,
  pickIncorrectFeedback,
} from '@/constants/messages';
import { useAudio } from '@/hooks/useAudio';
import { useProgress } from '@/hooks/useProgress';

type ContinueFn = (wasCorrect: boolean) => void;

/**
 * Celebration/retry feedback for mini-games.
 * Correct: random "Tama!" / "Ang galing mo!" only — no answer re-read.
 * Incorrect: random "Mali" / "Subukan natin ulit!"
 */
export function useRoundFeedback() {
  const { speak, stop } = useAudio();
  const { progress } = useProgress();
  const [showFeedback, setShowFeedback] = useState(false);
  const [feedbackKind, setFeedbackKind] = useState<FeedbackKind | null>(null);
  const [feedbackMessage, setFeedbackMessage] = useState<string | undefined>();
  const advanceTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearTimers = () => {
    if (advanceTimerRef.current) {
      clearTimeout(advanceTimerRef.current);
      advanceTimerRef.current = null;
    }
  };

  useEffect(() => {
    return () => {
      clearTimers();
      void stop();
    };
  }, [stop]);

  const runFeedback = (params: {
    correct: boolean;
    isLastQuestion: boolean;
    continueAfterFeedback: ContinueFn;
  }) => {
    clearTimers();

    const message = params.correct
      ? pickCorrectFeedback()
      : pickIncorrectFeedback();

    setFeedbackKind(params.correct ? 'correct' : 'incorrect');
    setFeedbackMessage(message);
    setShowFeedback(true);
    if (progress.feedbackSoundEnabled) {
      void speak(message);
    }

    const delay = params.correct
      ? FEEDBACK_TIMING.correctMs +
        (params.isLastQuestion ? FEEDBACK_TIMING.roundCompleteExtraMs : 0)
      : FEEDBACK_TIMING.incorrectMs;

    advanceTimerRef.current = setTimeout(() => {
      setShowFeedback(false);
      setFeedbackKind(null);
      setFeedbackMessage(undefined);
      params.continueAfterFeedback(params.correct);
    }, delay);
  };

  return {
    showFeedback,
    feedbackKind,
    feedbackMessage,
    runFeedback,
  };
}
