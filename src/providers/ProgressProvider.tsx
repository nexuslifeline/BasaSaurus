import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';

import type { AnswerCasing } from '@/constants/answerCasing';
import type { QuestionsPerRound } from '@/constants/gameplay';
import {
  applyActivityCompletion,
  applyGuessWordLevelCompletion,
  loadProgress,
  markGameIntroSeen,
  resetProgress,
  saveProgress,
} from '@/services/progressService';
import type { ActivityId, WordLevelId } from '@/types/learning';
import { DEFAULT_PROGRESS, type ProgressState } from '@/types/progress';

interface ProgressContextValue {
  progress: ProgressState;
  isReady: boolean;
  recordActivityCompletion: (
    activityId: ActivityId,
    starsEarned: number,
    questionsCompleted: number,
  ) => Promise<void>;
  recordGuessWordLevelCompletion: (
    levelId: WordLevelId,
    starsEarned: number,
    questionsCompleted: number,
  ) => Promise<void>;
  setSoundEnabled: (enabled: boolean) => Promise<void>;
  setFeedbackSoundEnabled: (enabled: boolean) => Promise<void>;
  setQuestionsPerRound: (count: QuestionsPerRound) => Promise<void>;
  setAnswerCasing: (casing: AnswerCasing) => Promise<void>;
  markActivityIntroSeen: (activityId: ActivityId) => Promise<void>;
  clearProgress: () => Promise<void>;
}

const ProgressContext = createContext<ProgressContextValue | null>(null);

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [progress, setProgress] = useState<ProgressState>({
    ...DEFAULT_PROGRESS,
    activities: {},
    guessWordLevels: {},
  });
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    let mounted = true;

    loadProgress().then((loaded) => {
      if (mounted) {
        setProgress(loaded);
        setIsReady(true);
      }
    });

    return () => {
      mounted = false;
    };
  }, []);

  const persist = useCallback(async (next: ProgressState) => {
    setProgress(next);
    await saveProgress(next);
  }, []);

  const recordActivityCompletion = useCallback(
    async (
      activityId: ActivityId,
      starsEarned: number,
      questionsCompleted: number,
    ) => {
      const next = applyActivityCompletion(
        progress,
        activityId,
        starsEarned,
        questionsCompleted,
      );
      await persist(next);
    },
    [persist, progress],
  );

  const recordGuessWordLevelCompletion = useCallback(
    async (
      levelId: WordLevelId,
      starsEarned: number,
      questionsCompleted: number,
    ) => {
      const next = applyGuessWordLevelCompletion(
        progress,
        levelId,
        starsEarned,
        questionsCompleted,
      );
      await persist(next);
    },
    [persist, progress],
  );

  const setSoundEnabled = useCallback(
    async (enabled: boolean) => {
      await persist({ ...progress, soundEnabled: enabled });
    },
    [persist, progress],
  );

  const setFeedbackSoundEnabled = useCallback(
    async (enabled: boolean) => {
      await persist({ ...progress, feedbackSoundEnabled: enabled });
    },
    [persist, progress],
  );

  const setQuestionsPerRound = useCallback(
    async (count: QuestionsPerRound) => {
      await persist({ ...progress, questionsPerRound: count });
    },
    [persist, progress],
  );

  const setAnswerCasing = useCallback(
    async (casing: AnswerCasing) => {
      await persist({ ...progress, answerCasing: casing });
    },
    [persist, progress],
  );

  const markActivityIntroSeen = useCallback(
    async (activityId: ActivityId) => {
      const next = markGameIntroSeen(progress, activityId);
      if (next === progress) {
        return;
      }
      await persist(next);
    },
    [persist, progress],
  );

  const clearProgress = useCallback(async () => {
    const fresh = await resetProgress();
    // Keep parent preferences across progress reset.
    const next = {
      ...fresh,
      soundEnabled: progress.soundEnabled,
      feedbackSoundEnabled: progress.feedbackSoundEnabled,
      questionsPerRound: progress.questionsPerRound,
      answerCasing: progress.answerCasing,
    };
    setProgress(next);
    await saveProgress(next);
  }, [
    progress.answerCasing,
    progress.feedbackSoundEnabled,
    progress.questionsPerRound,
    progress.soundEnabled,
  ]);

  const value = useMemo(
    () => ({
      progress,
      isReady,
      recordActivityCompletion,
      recordGuessWordLevelCompletion,
      setSoundEnabled,
      setFeedbackSoundEnabled,
      setQuestionsPerRound,
      setAnswerCasing,
      markActivityIntroSeen,
      clearProgress,
    }),
    [
      progress,
      isReady,
      recordActivityCompletion,
      recordGuessWordLevelCompletion,
      setSoundEnabled,
      setFeedbackSoundEnabled,
      setQuestionsPerRound,
      setAnswerCasing,
      markActivityIntroSeen,
      clearProgress,
    ],
  );

  return (
    <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>
  );
}

export function useProgressContext(): ProgressContextValue {
  const context = useContext(ProgressContext);
  if (!context) {
    throw new Error('useProgressContext must be used within ProgressProvider');
  }
  return context;
}
