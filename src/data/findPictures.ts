import { DEFAULT_QUESTIONS_PER_ROUND } from '@/constants/gameplay';
import { level1Words } from '@/data/words/level1';
import type { FindPictureQuestion } from '@/types/learning';
import { pickRandom, pickRandomFill, shuffle } from '@/utils/shuffle';

export function createFindPictureQuestions(
  count = DEFAULT_QUESTIONS_PER_ROUND,
): FindPictureQuestion[] {
  const selected = pickRandomFill(level1Words, count);

  return selected.map((word, index) => {
    const distractors = pickRandom(
      level1Words.filter((item) => item.id !== word.id),
      2,
    ).map((item) => item.imageKey);

    const imageChoices = shuffle([word.imageKey, ...distractors]);

    return {
      id: `find-${word.id}-${index + 1}`,
      word: word.word,
      imageChoices,
      correctImageKey: word.imageKey,
      correctAnswer: word.imageKey,
      audioKey: word.audioKey,
      difficulty: word.difficulty,
    };
  });
}
