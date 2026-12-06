import AsyncStorage from '@react-native-async-storage/async-storage';

import { normalizeAnswerCasing } from '@/constants/answerCasing';
import { normalizeQuestionsPerRound } from '@/constants/gameplay';
import { getUnlockableDinosaurs } from '@/data/dinosaurs';
import type { ActivityId, WordLevelId } from '@/types/learning';
import { DEFAULT_PROGRESS, type ProgressState } from '@/types/progress';

const STORAGE_KEY = 'basa-saurus-progress-v2';

export async function loadProgress(): Promise<ProgressState> {
  try {
    const raw = await AsyncStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return {
        ...DEFAULT_PROGRESS,
        activities: {},
        guessWordLevels: {},
      };
    }

    const parsed = JSON.parse(raw) as Partial<ProgressState>;
    return {
      ...DEFAULT_PROGRESS,
      ...parsed,
      activities: parsed.activities ?? {},
      guessWordLevels: parsed.guessWordLevels ?? {},
      unlockedDinosaurIds:
        parsed.unlockedDinosaurIds ?? DEFAULT_PROGRESS.unlockedDinosaurIds,
      unlockedGuessWordLevel:
        parsed.unlockedGuessWordLevel ??
        DEFAULT_PROGRESS.unlockedGuessWordLevel,
      questionsPerRound: normalizeQuestionsPerRound(parsed.questionsPerRound),
      answerCasing: normalizeAnswerCasing(parsed.answerCasing),
      soundEnabled: parsed.soundEnabled ?? DEFAULT_PROGRESS.soundEnabled,
      feedbackSoundEnabled:
        parsed.feedbackSoundEnabled ?? DEFAULT_PROGRESS.feedbackSoundEnabled,
      seenGameIntros: parsed.seenGameIntros ?? DEFAULT_PROGRESS.seenGameIntros,
    };
  } catch {
    return {
      ...DEFAULT_PROGRESS,
      activities: {},
      guessWordLevels: {},
    };
  }
}

export async function saveProgress(progress: ProgressState): Promise<void> {
  try {
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Offline-first: ignore persistence failures.
  }
}

export async function resetProgress(): Promise<ProgressState> {
  const fresh: ProgressState = {
    ...DEFAULT_PROGRESS,
    activities: {},
    guessWordLevels: {},
  };
  await saveProgress(fresh);
  return fresh;
}

export function applyActivityCompletion(
  progress: ProgressState,
  activityId: ActivityId,
  starsEarned: number,
  questionsCompleted: number,
): ProgressState {
  const existing = progress.activities[activityId];
  const nextStars = progress.totalStars + starsEarned;
  const unlocked = Array.from(
    new Set([
      ...progress.unlockedDinosaurIds,
      ...getUnlockableDinosaurs(nextStars),
    ]),
  );

  return {
    ...progress,
    totalStars: nextStars,
    completedQuestions: progress.completedQuestions + questionsCompleted,
    unlockedDinosaurIds: unlocked,
    lastActivityId: activityId,
    activities: {
      ...progress.activities,
      [activityId]: {
        completedCount: (existing?.completedCount ?? 0) + 1,
        bestStars: Math.max(existing?.bestStars ?? 0, starsEarned),
        lastPlayedAt: new Date().toISOString(),
      },
    },
  };
}

export function applyGuessWordLevelCompletion(
  progress: ProgressState,
  levelId: WordLevelId,
  starsEarned: number,
  questionsCompleted: number,
): ProgressState {
  const key = String(levelId);
  const existing = progress.guessWordLevels[key];
  const activityExisting = progress.activities['guess-word'];
  const nextStars = progress.totalStars + starsEarned;
  const unlockCandidate = Math.min(3, levelId + 1) as WordLevelId;
  const nextUnlocked = Math.max(
    progress.unlockedGuessWordLevel,
    unlockCandidate,
  ) as WordLevelId;

  return {
    ...progress,
    totalStars: nextStars,
    completedQuestions: progress.completedQuestions + questionsCompleted,
    unlockedGuessWordLevel: nextUnlocked,
    currentLevel: Math.max(progress.currentLevel, nextUnlocked),
    lastActivityId: 'guess-word',
    unlockedDinosaurIds: Array.from(
      new Set([
        ...progress.unlockedDinosaurIds,
        ...getUnlockableDinosaurs(nextStars),
      ]),
    ),
    guessWordLevels: {
      ...progress.guessWordLevels,
      [key]: {
        completedCount: (existing?.completedCount ?? 0) + 1,
        bestStars: Math.max(existing?.bestStars ?? 0, starsEarned),
        completed: true,
        lastPlayedAt: new Date().toISOString(),
      },
    },
    activities: {
      ...progress.activities,
      'guess-word': {
        completedCount: (activityExisting?.completedCount ?? 0) + 1,
        bestStars: Math.max(activityExisting?.bestStars ?? 0, starsEarned),
        lastPlayedAt: new Date().toISOString(),
      },
    },
  };
}

export function isGuessWordLevelUnlocked(
  progress: ProgressState,
  levelId: WordLevelId,
): boolean {
  return levelId <= progress.unlockedGuessWordLevel;
}

export function markGameIntroSeen(
  progress: ProgressState,
  activityId: ActivityId,
): ProgressState {
  if (progress.seenGameIntros.includes(activityId)) {
    return progress;
  }

  return {
    ...progress,
    seenGameIntros: [...progress.seenGameIntros, activityId],
  };
}
