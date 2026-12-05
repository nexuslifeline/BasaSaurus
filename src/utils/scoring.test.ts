import { calculateStars, isAnswerCorrect } from '@/utils/scoring';

describe('scoring', () => {
  it('awards base star for completion', () => {
    expect(
      calculateStars({
        totalQuestions: 5,
        correctFirstTry: 2,
        mistakes: 4,
      }),
    ).toBe(1);
  });

  it('awards bonus stars for few mistakes and perfect first tries', () => {
    expect(
      calculateStars({
        totalQuestions: 5,
        correctFirstTry: 5,
        mistakes: 0,
      }),
    ).toBe(3);
  });

  it('handles empty question lists', () => {
    expect(
      calculateStars({
        totalQuestions: 0,
        correctFirstTry: 0,
        mistakes: 0,
      }),
    ).toBe(0);
  });

  it('validates answers case-insensitively', () => {
    expect(isAnswerCorrect('pusa', 'PUSA')).toBe(true);
    expect(isAnswerCorrect('BAKA', 'PUSA')).toBe(false);
  });
});
