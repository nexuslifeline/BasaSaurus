import {
  DEFAULT_ANSWER_CASING,
  type AnswerCasing,
} from '@/constants/answerCasing';
import {
  DEFAULT_QUESTIONS_PER_ROUND,
  type QuestionsPerRound,
} from '@/constants/gameplay';
import type { WordLevelId } from '@/types/learning';

export interface ActivityProgress {
  completedCount: number;
  bestStars: number;
  lastPlayedAt?: string;
}

export interface GuessWordLevelProgress {
  completedCount: number;
  bestStars: number;
  completed: boolean;
  lastPlayedAt?: string;
}

export interface ProgressState {
  totalStars: number;
  unlockedDinosaurIds: string[];
  currentLevel: number;
  completedQuestions: number;
  activities: Record<string, ActivityProgress>;
  guessWordLevels: Record<string, GuessWordLevelProgress>;
  unlockedGuessWordLevel: WordLevelId;
  soundEnabled: boolean;
  /** Speak "Tama!" / "Mali" on the feedback modal (default off). */
  feedbackSoundEnabled: boolean;
  /** Questions per gameplay round (parent setting). */
  questionsPerRound: QuestionsPerRound;
  /** How answer boxes / word prompts are capitalized (display only). */
  answerCasing: AnswerCasing;
  /** Activity ids that already showed Basa-Saurus's first-time intro. */
  seenGameIntros: string[];
  lastActivityId?: string;
}

export const DEFAULT_PROGRESS: ProgressState = {
  totalStars: 0,
  unlockedDinosaurIds: ['trex'],
  currentLevel: 1,
  completedQuestions: 0,
  activities: {},
  guessWordLevels: {},
  unlockedGuessWordLevel: 1,
  soundEnabled: true,
  feedbackSoundEnabled: true,
  questionsPerRound: DEFAULT_QUESTIONS_PER_ROUND,
  answerCasing: DEFAULT_ANSWER_CASING,
  seenGameIntros: [],
};
