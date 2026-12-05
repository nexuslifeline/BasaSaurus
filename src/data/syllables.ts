import type { SyllableQuestion } from '@/types/learning';
import { pickRandom, shuffle } from '@/utils/shuffle';

const ROUND_SIZE = 5;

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

export function createSyllableQuestions(count = ROUND_SIZE): SyllableQuestion[] {
  const selected = pickRandom(syllableCatalog, Math.min(count, syllableCatalog.length));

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
