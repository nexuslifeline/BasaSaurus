/** How answer / question words are shown in gameplay (display only). */
export const ANSWER_CASING_OPTIONS = [
  'lowercase',
  'uppercase',
  'capitalize',
] as const;

export type AnswerCasing = (typeof ANSWER_CASING_OPTIONS)[number];

export const DEFAULT_ANSWER_CASING: AnswerCasing = 'lowercase';

export const ANSWER_CASING_LABELS: Record<AnswerCasing, string> = {
  lowercase: 'aa',
  uppercase: 'AA',
  capitalize: 'Aa',
};

export const ANSWER_CASING_HINTS: Record<AnswerCasing, string> = {
  lowercase: 'Maliit na titik',
  uppercase: 'Malalaking titik',
  capitalize: 'Unang titik malaki',
};

export function normalizeAnswerCasing(value: unknown): AnswerCasing {
  if (
    typeof value === 'string' &&
    (ANSWER_CASING_OPTIONS as readonly string[]).includes(value)
  ) {
    return value as AnswerCasing;
  }
  return DEFAULT_ANSWER_CASING;
}
