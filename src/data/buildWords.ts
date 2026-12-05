import { DEFAULT_QUESTIONS_PER_ROUND } from '@/constants/gameplay';
import { level1Words } from '@/data/words/level1';
import type { WordDefinition } from '@/types/learning';
import { pickRandom, pickRandomFill, shuffle } from '@/utils/shuffle';

/** Total pantig chips shown (correct syllables + distractors). */
const BANK_SIZE = 4;

export interface BuildWordQuestion {
  id: string;
  word: string;
  syllables: string[];
  imageKey: string;
  bank: string[];
  correctAnswer: string;
  difficulty: number;
}

function buildBank(word: WordDefinition, pool: WordDefinition[]): string[] {
  const targetSet = new Set(word.syllables);
  const distractorCount = Math.max(0, BANK_SIZE - word.syllables.length);

  const candidates = shuffle(
    pool
      .filter((item) => item.id !== word.id)
      .flatMap((item) => item.syllables)
      .filter((syllable) => !targetSet.has(syllable)),
  );

  const extras = [...new Set(candidates)].slice(0, distractorCount);

  while (extras.length < distractorCount) {
    const fallback = pickRandom(['LA', 'BA', 'KA', 'MA', 'TA', 'NA'], 1)[0];
    if (fallback && !targetSet.has(fallback) && !extras.includes(fallback)) {
      extras.push(fallback);
    } else {
      break;
    }
  }

  return shuffle([...word.syllables, ...extras]);
}

export function createBuildWordQuestions(
  count = DEFAULT_QUESTIONS_PER_ROUND,
): BuildWordQuestion[] {
  const pool = level1Words.filter((word) => word.syllables.length >= 2);
  const selected = pickRandomFill(pool, count);

  return selected.map((word, index) => ({
    id: `build-${word.id}-${index + 1}`,
    word: word.word,
    syllables: word.syllables,
    imageKey: word.imageKey,
    bank: buildBank(word, pool),
    correctAnswer: word.word,
    difficulty: word.difficulty,
  }));
}
