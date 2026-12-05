import { level1Words } from '@/data/words/level1';
import { level2Words } from '@/data/words/level2';
import { level3Words } from '@/data/words/level3';
import type {
  WordDefinition,
  WordLevelDefinition,
  WordLevelId,
  WordQuestion,
} from '@/types/learning';
import { DEFAULT_QUESTIONS_PER_ROUND } from '@/constants/gameplay';
import { pickRandom, pickRandomFill, shuffle } from '@/utils/shuffle';

export { DEFAULT_QUESTIONS_PER_ROUND as ROUND_SIZE } from '@/constants/gameplay';
export const MIN_WORDS_PER_LEVEL = 25;

export const wordLevels: WordLevelDefinition[] = [
  {
    id: 1,
    title: 'Madadaling Salita',
    subtitle: 'Antas 1',
    description: '2 pantig · maiikling pantig',
    words: level1Words,
  },
  {
    id: 2,
    title: 'Katamtamang Salita',
    subtitle: 'Antas 2',
    description: '2+ pantig · maiikling pantig',
    words: level2Words,
  },
  {
    id: 3,
    title: 'Mas Mahahabang Salita',
    subtitle: 'Antas 3',
    description: 'Karaniwang salita · maaaring mahaba ang pantig',
    words: level3Words,
  },
];

export const allWordDefinitions: WordDefinition[] = wordLevels.flatMap(
  (level) => level.words,
);

export function getWordLevel(levelId: WordLevelId): WordLevelDefinition {
  const level = wordLevels.find((item) => item.id === levelId);
  if (!level) {
    throw new Error(`Unknown word level: ${levelId}`);
  }
  return level;
}

export function validateWordLevels(): string[] {
  const errors: string[] = [];
  const seenIds = new Set<string>();
  const seenWords = new Set<string>();

  for (const level of wordLevels) {
    if (level.words.length < MIN_WORDS_PER_LEVEL) {
      errors.push(
        `Level ${level.id} has ${level.words.length} words; need at least ${MIN_WORDS_PER_LEVEL}.`,
      );
    }

    for (const word of level.words) {
      if (seenIds.has(word.id)) {
        errors.push(`Duplicate word id: ${word.id}`);
      }
      seenIds.add(word.id);

      const normalized = word.word.toUpperCase();
      if (seenWords.has(normalized)) {
        errors.push(`Duplicate Filipino word across levels: ${normalized}`);
      }
      seenWords.add(normalized);

      if (word.difficulty !== level.id) {
        errors.push(`Word ${word.id} difficulty does not match level ${level.id}`);
      }

      if (level.id === 1) {
        if (word.syllables.length !== 2) {
          errors.push(
            `Word ${word.id} must have exactly 2 syllables for level 1.`,
          );
        }
        for (const syllable of word.syllables) {
          if (syllable.length < 1 || syllable.length > 2) {
            errors.push(
              `Word ${word.id} syllable "${syllable}" must be 1–2 letters.`,
            );
          }
        }
      }

      if (level.id === 2) {
        if (word.syllables.length < 2) {
          errors.push(
            `Word ${word.id} must have at least 2 syllables for level 2.`,
          );
        }
        for (const syllable of word.syllables) {
          if (syllable.length < 1 || syllable.length > 3) {
            errors.push(
              `Word ${word.id} syllable "${syllable}" must be 1–3 letters.`,
            );
          }
        }
      }

      if (level.id === 3) {
        if (word.syllables.length < 2) {
          errors.push(
            `Word ${word.id} must have at least 2 syllables for level 3.`,
          );
        }
        for (const syllable of word.syllables) {
          if (syllable.length < 1) {
            errors.push(`Word ${word.id} has an empty syllable.`);
          }
        }
      }
    }
  }

  return errors;
}

function buildChoices(
  correct: WordDefinition,
  pool: WordDefinition[],
): string[] {
  const distractors = pickRandom(
    pool.filter((item) => item.id !== correct.id),
    2,
  ).map((item) => item.word);

  while (distractors.length < 2) {
    distractors.push('???');
  }

  return shuffle([correct.word, ...distractors]);
}

export function createGuessWordRound(
  levelId: WordLevelId,
  count = DEFAULT_QUESTIONS_PER_ROUND,
): WordQuestion[] {
  const level = getWordLevel(levelId);
  const selected = pickRandomFill(level.words, count);

  return selected.map((word, index) => ({
    id: `${word.id}-${index + 1}`,
    word: word.word,
    syllables: word.syllables,
    imageKey: word.imageKey,
    audioKey: word.audioKey,
    choices: buildChoices(word, level.words),
    correctAnswer: word.word,
    difficulty: word.difficulty,
  }));
}

const levelValidationErrors = validateWordLevels();
if (levelValidationErrors.length > 0 && typeof __DEV__ !== 'undefined' && __DEV__) {
  console.warn('[Basa-Saurus] Word level validation:', levelValidationErrors);
}

/** @deprecated Prefer createGuessWordRound(levelId) */
export function getLegacyWordQuestions(): WordQuestion[] {
  return createGuessWordRound(1);
}
