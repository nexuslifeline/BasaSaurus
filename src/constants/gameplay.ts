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
