import type { AnswerCasing } from '@/constants/answerCasing';

/**
 * Display-only casing for answer boxes / word prompts.
 * Matching and audio keep the original stored string.
 */
export function formatAnswerCasing(
  text: string,
  casing: AnswerCasing,
): string {
  const raw = text.trim();
  if (!raw) {
    return raw;
  }

  switch (casing) {
    case 'uppercase':
      return raw.toLocaleUpperCase('fil-PH');
    case 'capitalize': {
      const lower = raw.toLocaleLowerCase('fil-PH');
      return (
        lower.charAt(0).toLocaleUpperCase('fil-PH') + lower.slice(1)
      );
    }
    case 'lowercase':
    default:
      return raw.toLocaleLowerCase('fil-PH');
  }
}
