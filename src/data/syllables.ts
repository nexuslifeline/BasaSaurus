import { DEFAULT_QUESTIONS_PER_ROUND } from '@/constants/gameplay';
import type { SyllableQuestion } from '@/types/learning';
import { pickRandom, pickRandomFill, shuffle } from '@/utils/shuffle';

export const vowelSet = ['A', 'E', 'I', 'O', 'U'] as const;

/** Full early-reading abakada consonants (including NG). */
export const consonantFamilies = [
  'B',
  'D',
  'G',
  'H',
  'K',
  'L',
  'M',
  'N',
  'NG',
  'P',
  'R',
  'S',
  'T',
  'W',
  'Y',
] as const;

export const syllableCatalog: string[] = [
  ...vowelSet,
  ...consonantFamilies.flatMap((consonant) =>
    vowelSet.map((vowel) => `${consonant}${vowel}`),
  ),
];

function familyFor(syllable: string): string[] {
  if (syllable.length === 1) {
    return [...vowelSet];
  }

  if (syllable.startsWith('NG')) {
    return vowelSet.map((vowel) => `NG${vowel}`);
  }

  const lead = syllable[0];
  return vowelSet.map((vowel) => `${lead}${vowel}`);
}

function buildChoices(correct: string, pool: string[]): string[] {
  const distractors = pickRandom(
    pool.filter((item) => item !== correct),
    2,
  );
  return shuffle([correct, ...distractors]);
}

export function createSyllableQuestions(
  count = DEFAULT_QUESTIONS_PER_ROUND,
): SyllableQuestion[] {
  const selected = pickRandomFill(syllableCatalog, count);

  return selected.map((syllable, index) => {
    const family = familyFor(syllable);

    return {
      id: `syl-${index + 1}-${syllable.toLowerCase()}`,
      syllable,
      choices: buildChoices(syllable, family),
      correctAnswer: syllable,
      audioKey: syllable.toLowerCase(),
      difficulty: syllable.length === 1 ? 1 : syllable.startsWith('NG') ? 3 : 2,
    };
  });
}
