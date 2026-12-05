import {
  MIN_WORDS_PER_LEVEL,
  createGuessWordRound,
  validateWordLevels,
  wordLevels,
} from '@/data/words/index';

describe('word levels', () => {
  it('has three levels with at least 15 unique words each', () => {
    expect(wordLevels).toHaveLength(3);
    expect(validateWordLevels()).toEqual([]);
    for (const level of wordLevels) {
      expect(level.words.length).toBeGreaterThanOrEqual(MIN_WORDS_PER_LEVEL);
    }
  });

  it('creates a round of the requested length without duplicate ids', () => {
    const round = createGuessWordRound(1, 5);
    expect(round).toHaveLength(5);
    const ids = round.map((item) => item.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const question of round) {
      expect(question.choices).toHaveLength(3);
      expect(question.choices).toContain(question.correctAnswer);
    }
  });

  it('can fill beyond the unique word pool when requested', () => {
    const round = createGuessWordRound(1, 20);
    expect(round).toHaveLength(20);
    expect(new Set(round.map((item) => item.id)).size).toBe(20);
  });
});
