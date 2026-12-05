import { level1Words } from '@/data/words/level1';
import type { WordDefinition } from '@/types/learning';
import { pickRandom, shuffle } from '@/utils/shuffle';

const ROUND_SIZE = 5;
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

export function createBuildWordQuestions(count = ROUND_SIZE): BuildWordQuestion[] {
  const pool = level1Words.filter((word) => word.syllables.length >= 2);
  const selected = pickRandom(pool, Math.min(count, pool.length));

  return selected.map((word) => ({
    id: `build-${word.id}`,
    word: word.word,
    syllables: word.syllables,
    imageKey: word.imageKey,
    bank: buildBank(word, pool),
    correctAnswer: word.word,
    difficulty: word.difficulty,
  }));
}
