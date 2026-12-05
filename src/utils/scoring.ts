export function calculateStars(params: {
  totalQuestions: number;
  correctFirstTry: number;
  mistakes: number;
}): number {
  const { totalQuestions, correctFirstTry, mistakes } = params;

  if (totalQuestions <= 0) {
    return 0;
  }

  let stars = 1;

  if (mistakes <= 1) {
    stars += 1;
  }

  if (correctFirstTry === totalQuestions) {
    stars += 1;
  }

  return Math.min(stars, 3);
}

export function isAnswerCorrect(answer: string, correctAnswer: string): boolean {
  return answer.trim().toUpperCase() === correctAnswer.trim().toUpperCase();
}
