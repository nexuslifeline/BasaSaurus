import { level1Words } from '@/data/words/level1';
import type { FindPictureQuestion } from '@/types/learning';
import { pickRandom, shuffle } from '@/utils/shuffle';

const ROUND_SIZE = 5;

export function createFindPictureQuestions(
  count = ROUND_SIZE,
): FindPictureQuestion[] {
  const selected = pickRandom(level1Words, Math.min(count, level1Words.length));

  return selected.map((word) => {
    const distractors = pickRandom(
      level1Words.filter((item) => item.id !== word.id),
      2,
    ).map((item) => item.imageKey);

    const imageChoices = shuffle([word.imageKey, ...distractors]);

    return {
      id: `find-${word.id}`,
      word: word.word,
      imageChoices,
      correctImageKey: word.imageKey,
      correctAnswer: word.imageKey,
      audioKey: word.audioKey,
      difficulty: word.difficulty,
    };
  });
}
