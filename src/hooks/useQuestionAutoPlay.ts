import { useEffect, useRef } from 'react';

import { scheduleQuestionAutoPlay } from '@/utils/autoPlayAudio';

type UseQuestionAutoPlayOptions = {
  /** Stable id for the current question; null/undefined skips. */
  questionId: string | null | undefined;
  /** When false, do not schedule (feedback, locked, missing question). */
  enabled?: boolean;
  /** Returns true if playback started; false triggers one retry. */
  play: () => Promise<boolean>;
};

/**
 * Per-screen auto-play for a new question: delay + one retry + dedupe.
 * Keeps the latest `play` via ref so the timer never calls a stale speak fn.
 */
export function useQuestionAutoPlay({
  questionId,
  enabled = true,
  play,
}: UseQuestionAutoPlayOptions): void {
  const lastAutoPlayedId = useRef<string | null>(null);
  const playRef = useRef(play);
  playRef.current = play;

  useEffect(() => {
    if (!questionId || !enabled) {
      return;
    }
    if (lastAutoPlayedId.current === questionId) {
      return;
    }

    const id = questionId;
    const timer = scheduleQuestionAutoPlay(async () => {
      lastAutoPlayedId.current = id;
      return playRef.current();
    });

    return () => clearTimeout(timer);
  }, [questionId, enabled]);
}
