/**
 * Preschool-friendly timing for Hulaan ang Salita.
 * Auto-advance after feedback — no "proceed" tap required.
 */
export const FEEDBACK_TIMING = {
  /** Celebrate correct answer, then go to next question. */
  correctMs: 1500,
  /** Show gentle retry cue, then unlock the same question. */
  incorrectMs: 1200,
  /** Extra beat after the final correct answer before result screen. */
  roundCompleteExtraMs: 400,
  /** Delay before speaking the answered word after "Tama!". */
  speakWordDelayMs: 450,
} as const;

/** Delay after a question appears before auto-playing its audio. */
export const AUTO_PLAY_DELAY_MS = 500;
/** One retry if the first auto-play was cancelled by a handoff race. */
export const AUTO_PLAY_RETRY_MS = 150;

/** Parent setting: how many questions each gameplay round uses. */
export const QUESTIONS_PER_ROUND_OPTIONS = [5, 10, 15, 20, 25] as const;
export type QuestionsPerRound = (typeof QUESTIONS_PER_ROUND_OPTIONS)[number];
export const DEFAULT_QUESTIONS_PER_ROUND: QuestionsPerRound = 10;

export function normalizeQuestionsPerRound(value: unknown): QuestionsPerRound {
  if (
    typeof value === 'number' &&
    (QUESTIONS_PER_ROUND_OPTIONS as readonly number[]).includes(value)
  ) {
    return value as QuestionsPerRound;
  }
  return DEFAULT_QUESTIONS_PER_ROUND;
}
